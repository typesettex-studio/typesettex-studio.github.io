/**
 * TypeSetTeX Studio — brief relay (Google Apps Script Web App)
 * ----------------------------------------------------------------------------
 * Receives the studio request form from the static site, validates it and
 * emails the brief + any attached files to the studio inbox through Gmail.
 *
 * One-time setup (see README section 6 for the full walkthrough):
 *   1. Open https://script.google.com/ while signed in as the studio Gmail
 *      account and create a blank project.
 *   2. Replace the default Code.gs with this file.
 *   3. Deploy -> New deployment -> Web app
 *        Execute as: Me
 *        Who has access: Anyone
 *      Authorise the Gmail permission when prompted, then copy the Web app URL
 *      (it ends in /exec) into FORM_ENDPOINT in script.js.
 *
 * FORM_TOKEN below must match the FORM_TOKEN in script.js. It is not a real
 * secret (it ships in the public JS) — it only filters casual spam along with
 * the hidden honeypot field.
 */

const OWNER_EMAIL = 'hellotypesettex.studio@gmail.com';
const FORM_TOKEN = 'aea69fbeeabf4fce9646d1bc5f6bc25b4b83';

const MAX_FILES = 3;
const MAX_FILE_BYTES = 10 * 1024 * 1024;        // 10 MB per file
const MAX_TOTAL_BYTES = 15 * 1024 * 1024;       // 15 MB across all files
const MAX_DETAILS_CHARS = 5000;
const ALLOWED_EXTENSIONS = [
  'pdf', 'doc', 'docx', 'odt', 'rtf', 'txt',
  'tex', 'bib', 'cls', 'sty',
  'zip', 'ppt', 'pptx', 'xls', 'xlsx',
  'png', 'jpg', 'jpeg'
];

function doGet() {
  return jsonResponse({ ok: true, service: 'TypeSetTeX brief relay', ready: true });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'The request was empty. Please try again.' });
    }

    let payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (error) {
      return jsonResponse({ ok: false, error: 'The request could not be read. Please try again.' });
    }

    if (!payload || typeof payload !== 'object') {
      return jsonResponse({ ok: false, error: 'The request could not be read. Please try again.' });
    }

    if (payload.token !== FORM_TOKEN) {
      return jsonResponse({ ok: false, error: 'This form is not connected correctly. Please email us directly.' });
    }

    // Honeypot: real visitors never see or fill this field.
    if (cleanLine(payload.website, 200)) {
      return jsonResponse({ ok: true });
    }

    const name = cleanLine(payload.name, 120);
    const email = cleanLine(payload.email, 200);
    const service = cleanLine(payload.service, 120);
    const plan = cleanLine(payload.plan, 160);
    const deadline = cleanLine(payload.deadline, 40);
    const template = cleanLine(payload.template, 200);
    const link = cleanLine(payload.link, 500);
    const details = cleanText(payload.details, MAX_DETAILS_CHARS);

    if (!name) throw badRequest('Please add your name.');
    if (!email || !isEmail(email)) throw badRequest('Please add a valid email address.');
    if (!service) throw badRequest('Please choose a service.');
    if (!details) throw badRequest('Please tell us a little about the project.');

    const rawFiles = Array.isArray(payload.files) ? payload.files : [];
    if (rawFiles.length > MAX_FILES) {
      throw badRequest('Please attach no more than ' + MAX_FILES + ' files.');
    }

    const attachments = [];
    const fileNotes = [];
    let totalBytes = 0;

    rawFiles.forEach(function (file) {
      if (!file || typeof file !== 'object') {
        throw badRequest('One of the attachments could not be read. Please try attaching it again.');
      }

      const fileName = sanitizeFileName(file.name);
      const extension = extensionOf(fileName);
      if (!fileName || ALLOWED_EXTENSIONS.indexOf(extension) === -1) {
        throw badRequest('One of the files is not a supported type. Attach PDF, Word, LaTeX, PPT, XLS, ZIP or image files.');
      }

      if (typeof file.data !== 'string' || !file.data || file.data.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(file.data)) {
        throw badRequest('The file "' + fileName + '" could not be read. Please try attaching it again.');
      }

      let bytes;
      try {
        bytes = Utilities.base64Decode(file.data);
      } catch (error) {
        throw badRequest('The file "' + fileName + '" could not be read. Please try attaching it again.');
      }

      if (bytes.length === 0) {
        throw badRequest('The file "' + fileName + '" is empty. Please choose another file.');
      }
      if (bytes.length > MAX_FILE_BYTES) {
        throw badRequest('The file "' + fileName + '" is larger than 10 MB.');
      }

      totalBytes += bytes.length;
      if (totalBytes > MAX_TOTAL_BYTES) {
        throw badRequest('The attachments are larger than 15 MB in total. Please attach fewer or smaller files.');
      }

      const mimeType = typeof file.type === 'string' && /^[\w.+-]+\/[\w.+-]+$/.test(file.type)
        ? file.type
        : 'application/octet-stream';

      attachments.push(Utilities.newBlob(bytes, mimeType, fileName));
      fileNotes.push(fileName + ' (' + formatBytes(bytes.length) + ')');
    });

    const submittedAt = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'd MMM yyyy, h:mm a') + ' IST';
    const subject = 'New brief — ' + service + ' — ' + name;

    const bodyLines = [
      'New free typesetting request (training mode)',
      '============================================',
      '',
      'Name: ' + name,
      'Email: ' + email,
      'Service: ' + service,
      plan ? 'Plan: ' + plan : null,
      'Deadline: ' + (deadline || 'Not specified'),
      'Target journal / template: ' + (template || 'Not specified'),
      'Draft link: ' + (link || 'Not provided'),
      '',
      fileNotes.length ? 'Attached files (' + fileNotes.length + '):' : 'Attached files: none',
      fileNotes.join('\n') || null,
      '',
      'Project details:',
      details,
      '',
      '---',
      'Sent from the TypeSetTeX Studio request form on ' + submittedAt + '.',
      'Reply directly to this email to answer ' + name + ' at ' + email + '.'
    ];

    const body = bodyLines.filter(function (line) { return line !== null; }).join('\n');

    const options = {
      name: 'TypeSetTeX Studio Request',
      replyTo: email
    };
    if (attachments.length) options.attachments = attachments;

    GmailApp.sendEmail(OWNER_EMAIL, subject, body, options);
    return jsonResponse({ ok: true });
  } catch (error) {
    if (error && error.isPublic) {
      return jsonResponse({ ok: false, error: error.message });
    }
    console.error('TypeSetTeX relay error: ' + (error && error.stack ? error.stack : error));
    return jsonResponse({
      ok: false,
      error: 'Something went wrong while sending your brief. Please try again or email ' + OWNER_EMAIL + '.'
    });
  }
}

function badRequest(message) {
  const error = new Error(message);
  error.isPublic = true;
  throw error;
}

function jsonResponse(object) {
  return ContentService
    .createTextOutput(JSON.stringify(object))
    .setMimeType(ContentService.MimeType.JSON);
}

function cleanLine(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function extensionOf(fileName) {
  const match = /\.([A-Za-z0-9]+)$/.exec(fileName || '');
  return match ? match[1].toLowerCase() : '';
}

function sanitizeFileName(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\\/:*?"<>|\u0000-\u001f\u007f]+/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
}

function formatBytes(bytes) {
  if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  if (bytes >= 1024) return Math.round(bytes / 1024) + ' KB';
  return bytes + ' B';
}
