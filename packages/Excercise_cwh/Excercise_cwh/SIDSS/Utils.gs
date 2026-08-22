/**
 * SIDSS - Utility Functions
 * Common helpers used across all modules
 */

var SPREADSHEET_ID = '12X-qGo1VMUPR_oB33aRiVmwrfAWEgqDKJ6-uzJSmgm4';

var SHEETS = {
  USERS: 'Users',
  ROSTERS: 'Rosters',
  SUBJECTS: 'Subjects',
  AUDIT_LOG: 'AuditLog',
  ADMISSIONS: 'Admissions',
  ACADEMICS: 'Academics',
  ATTENDANCE: 'Attendance',
  FEE_DETAILS: 'Fee Details',
  TRAINING: 'Training & Courses',
  SKILLS: 'Skills',
  PLACEMENT: 'Placement',
  STUDENT_REPORT: 'Student Report'
};

var ROLES = {
  PRINCIPAL: 'principal',
  HOD: 'hod',
  DEPT_ADMIN: 'dept_admin',
  PLACEMENT_OFFICER: 'placement_officer',
  INSTITUTE_ADMIN: 'institute_admin'
};

var SESSION_TTL = 21600; // 6 hours in seconds

function getSpreadsheet_() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function getSheet_(sheetName) {
  var ss = getSpreadsheet_();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    throw new Error('Sheet not found: ' + sheetName);
  }
  return sheet;
}

function getSheetData_(sheetName) {
  var sheet = getSheet_(sheetName);
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return { headers: data[0] || [], rows: [] };
  var headers = data[0].map(function(h) { return String(h).trim(); });
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var row = {};
    var empty = true;
    for (var j = 0; j < headers.length; j++) {
      row[headers[j]] = data[i][j];
      if (data[i][j] !== '' && data[i][j] !== null) empty = false;
    }
    if (!empty) {
      row._rowIndex = i + 1;
      rows.push(row);
    }
  }
  return { headers: headers, rows: rows };
}

function appendRow_(sheetName, rowObj) {
  var sheet = getSheet_(sheetName);
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
    .map(function(h) { return String(h).trim(); });
  var row = headers.map(function(h) { return rowObj[h] !== undefined ? rowObj[h] : ''; });
  sheet.appendRow(row);
  return sheet.getLastRow();
}

function updateRow_(sheetName, rowIndex, rowObj) {
  var sheet = getSheet_(sheetName);
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
    .map(function(h) { return String(h).trim(); });
  headers.forEach(function(h, idx) {
    if (rowObj[h] !== undefined) {
      sheet.getRange(rowIndex, idx + 1).setValue(rowObj[h]);
    }
  });
}

function deleteRow_(sheetName, rowIndex) {
  getSheet_(sheetName).deleteRow(rowIndex);
}

function findRowIndex_(sheetName, matchFn) {
  var data = getSheetData_(sheetName);
  for (var i = 0; i < data.rows.length; i++) {
    if (matchFn(data.rows[i])) return data.rows[i]._rowIndex;
  }
  return -1;
}

function jsonResponse_(obj) {
  return obj;
}

function success_(data, message) {
  return { success: true, data: data || {}, message: message || '' };
}

function error_(message) {
  return { success: false, message: message || 'An error occurred' };
}

function normalizeRole_(role) {
  return String(role || '').trim().toLowerCase().replace(/\s+/g, '_');
}

function normalizeEmail_(email) {
  return String(email || '').trim().toLowerCase();
}

function generateSessionId_() {
  return Utilities.getUuid() + '-' + new Date().getTime();
}

function getSession_(sessionId) {
  if (!sessionId) return null;
  var cache = CacheService.getScriptCache();
  var raw = cache.get('session_' + sessionId);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function setSession_(sessionId, userObj) {
  var cache = CacheService.getScriptCache();
  cache.put('session_' + sessionId, JSON.stringify(userObj), SESSION_TTL);
}

function destroySession_(sessionId) {
  if (!sessionId) return;
  CacheService.getScriptCache().remove('session_' + sessionId);
}

function requireSession_(sessionId) {
  var session = getSession_(sessionId);
  if (!session) {
    throw new Error('Session expired. Please login again.');
  }
  return session;
}

function canAccessDepartment_(session, department) {
  var role = normalizeRole_(session.role);
  if (role === ROLES.PRINCIPAL || role === ROLES.INSTITUTE_ADMIN || role === ROLES.PLACEMENT_OFFICER) {
    return true;
  }
  if (session.scopeDept === 'ALL') return true;
  return String(session.scopeDept).toUpperCase() === String(department).toUpperCase();
}

function filterByScope_(session, rows, deptField) {
  deptField = deptField || 'Department';
  var role = normalizeRole_(session.role);
  if (role === ROLES.PRINCIPAL || role === ROLES.INSTITUTE_ADMIN) return rows;
  if (role === ROLES.PLACEMENT_OFFICER) return rows;
  if (session.scopeDept === 'ALL') return rows;
  var dept = String(session.scopeDept).toUpperCase();
  return rows.filter(function(r) {
    return String(r[deptField] || r['Course'] || '').toUpperCase() === dept;
  });
}

function calculateGrade_(totalMarks) {
  var m = Number(totalMarks);
  if (isNaN(m)) return { grade: 'F', gradePoint: 0 };
  if (m >= 90) return { grade: 'S', gradePoint: 10 };
  if (m >= 80) return { grade: 'A', gradePoint: 9 };
  if (m >= 70) return { grade: 'B', gradePoint: 8 };
  if (m >= 60) return { grade: 'C', gradePoint: 7 };
  if (m >= 50) return { grade: 'D', gradePoint: 6 };
  if (m >= 40) return { grade: 'E', gradePoint: 5 };
  return { grade: 'F', gradePoint: 0 };
}

function calculateSGPA_(marksRows) {
  if (!marksRows.length) return 0;
  var totalCredits = 0;
  var weightedPoints = 0;
  marksRows.forEach(function(r) {
    var credits = Number(r.Credits) || 0;
    var gp = Number(r.Grade_Point) || calculateGrade_(r.Marks || r.Total_Marks).gradePoint;
    if (r.Grade === 'F' || gp === 0) {
      weightedPoints += 0;
    } else {
      weightedPoints += gp * credits;
    }
    totalCredits += credits;
  });
  return totalCredits > 0 ? Math.round((weightedPoints / totalCredits) * 100) / 100 : 0;
}

function countBacklogs_(marksRows) {
  return marksRows.filter(function(r) {
    var grade = String(r.Grade || '').toUpperCase();
    var gp = Number(r.Grade_Point);
    if (grade === 'F') return true;
    if (!isNaN(gp) && gp === 0) return true;
    var marks = Number(r.Marks || r.Total_Marks);
    return !isNaN(marks) && marks < 40;
  }).length;
}

function paginate_(rows, page, pageSize, search, sortField, sortDir, filters) {
  page = Math.max(1, Number(page) || 1);
  pageSize = Math.max(1, Math.min(100, Number(pageSize) || 10));
  var filtered = rows.slice();

  if (search) {
    var q = String(search).toLowerCase();
    filtered = filtered.filter(function(r) {
      return Object.keys(r).some(function(k) {
        if (k === '_rowIndex') return false;
        return String(r[k]).toLowerCase().indexOf(q) !== -1;
      });
    });
  }

  if (filters) {
    Object.keys(filters).forEach(function(key) {
      var val = filters[key];
      if (val !== '' && val !== null && val !== undefined) {
        filtered = filtered.filter(function(r) {
          return String(r[key]) === String(val);
        });
      }
    });
  }

  if (sortField) {
    var dir = sortDir === 'desc' ? -1 : 1;
    filtered.sort(function(a, b) {
      var av = a[sortField];
      var bv = b[sortField];
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }

  var total = filtered.length;
  var start = (page - 1) * pageSize;
  var paged = filtered.slice(start, start + pageSize);
  return {
    rows: paged,
    total: total,
    page: page,
    pageSize: pageSize,
    totalPages: Math.ceil(total / pageSize) || 1
  };
}

function exportToCSV_(rows, columns) {
  if (!rows.length) return '';
  var cols = columns || Object.keys(rows[0]).filter(function(k) { return k !== '_rowIndex'; });
  var lines = [cols.join(',')];
  rows.forEach(function(r) {
    lines.push(cols.map(function(c) {
      var v = r[c] !== undefined && r[c] !== null ? String(r[c]) : '';
      if (v.indexOf(',') !== -1 || v.indexOf('"') !== -1) {
        v = '"' + v.replace(/"/g, '""') + '"';
      }
      return v;
    }).join(','));
  });
  return lines.join('\n');
}

function getRosterByUSN_(usn) {
  var data = getSheetData_(SHEETS.ROSTERS);
  for (var i = 0; i < data.rows.length; i++) {
    if (String(data.rows[i].USN).toUpperCase() === String(usn).toUpperCase()) {
      return data.rows[i];
    }
  }
  return null;
}

function updateStudentReport_(usn) {
  var roster = getRosterByUSN_(usn);
  if (!roster) return;

  var acadData = getSheetData_(SHEETS.ACADEMICS);
  var studentMarks = acadData.rows.filter(function(r) {
    return String(r.USN).toUpperCase() === String(usn).toUpperCase();
  });

  var cgpa = calculateSGPA_(studentMarks);
  var backlogs = countBacklogs_(studentMarks);

  var attData = getSheetData_(SHEETS.ATTENDANCE);
  var attRows = attData.rows.filter(function(r) {
    return String(r.USN).toUpperCase() === String(usn).toUpperCase();
  });
  var avgAtt = 0;
  if (attRows.length) {
    var sum = attRows.reduce(function(s, r) { return s + (Number(r.Percentage) || 0); }, 0);
    avgAtt = Math.round((sum / attRows.length) * 100) / 100;
  }

  var feeData = getSheetData_(SHEETS.FEE_DETAILS);
  var feeRows = feeData.rows.filter(function(r) {
    return String(r.USN).toUpperCase() === String(usn).toUpperCase();
  });
  var feesDue = feeRows.reduce(function(s, r) { return s + (Number(r.Due_Amount) || 0); }, 0);

  var placeData = getSheetData_(SHEETS.PLACEMENT);
  var placements = placeData.rows.filter(function(r) {
    return String(r.USN).toUpperCase() === String(usn).toUpperCase();
  });
  var placementStatus = placements.length ? (placements[placements.length - 1].Status || 'Placed') : 'Not Placed';

  var reportData = getSheetData_(SHEETS.STUDENT_REPORT);
  var existing = reportData.rows.find(function(r) {
    return String(r.USN).toUpperCase() === String(usn).toUpperCase();
  });

  var reportRow = {
    USN: usn,
    'Student_Name': roster.Name,
    CGPA: cgpa,
    Backlogs: backlogs,
    'Attendance %': avgAtt,
    Fees_Due: feesDue,
    Placement_Status: placementStatus,
    Profile_Link: existing ? (existing.Profile_Link || '') : ''
  };

  if (existing) {
    updateRow_(SHEETS.STUDENT_REPORT, existing._rowIndex, reportRow);
  } else {
    appendRow_(SHEETS.STUDENT_REPORT, reportRow);
  }

  updateRow_(SHEETS.ROSTERS, roster._rowIndex, { CGPA: cgpa, Backlogs: backlogs });
}

function updateAllStudentReports_() {
  var rosterData = getSheetData_(SHEETS.ROSTERS);
  rosterData.rows.forEach(function(r) {
    updateStudentReport_(r.USN);
  });
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
