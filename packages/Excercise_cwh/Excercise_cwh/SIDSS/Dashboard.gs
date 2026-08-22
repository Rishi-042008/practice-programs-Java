/**
 * SIDSS - Dashboard Module
 */

function getDashboardData(sessionId) {
  try {
    var session = requireSession_(sessionId);
    var rosterData = getSheetData_(SHEETS.ROSTERS);
    var students = filterByScope_(session, rosterData.rows);

    var totalStudents = students.length;
    var avgCGPA = 0;
    var backlogCount = 0;
    var cgpaSum = 0;

    students.forEach(function(s) {
      cgpaSum += Number(s.CGPA) || 0;
      if (Number(s.Backlogs) > 0) backlogCount++;
    });
    avgCGPA = totalStudents ? Math.round((cgpaSum / totalStudents) * 100) / 100 : 0;

    var placeData = getSheetData_(SHEETS.PLACEMENT);
    var placements = placeData.rows.filter(function(p) {
      return students.some(function(s) {
        return String(s.USN).toUpperCase() === String(p.USN).toUpperCase();
      });
    });

    var attData = getSheetData_(SHEETS.ATTENDANCE);
    var attRows = attData.rows.filter(function(a) {
      return students.some(function(s) {
        return String(s.USN).toUpperCase() === String(a.USN).toUpperCase();
      });
    });
    var avgAttendance = 0;
    if (attRows.length) {
      var attSum = attRows.reduce(function(sum, r) { return sum + (Number(r.Percentage) || 0); }, 0);
      avgAttendance = Math.round((attSum / attRows.length) * 100) / 100;
    }

    var feeData = getSheetData_(SHEETS.FEE_DETAILS);
    var feePending = 0;
    feeData.rows.forEach(function(f) {
      if (students.some(function(s) { return String(s.USN).toUpperCase() === String(f.USN).toUpperCase(); })) {
        feePending += Number(f.Due_Amount) || 0;
      }
    });

    var trainingData = getSheetData_(SHEETS.TRAINING);
    var trainingCount = trainingData.rows.length;

    var deptCGPA = {};
    students.forEach(function(s) {
      var dept = s.Department || 'Unknown';
      if (!deptCGPA[dept]) deptCGPA[dept] = { sum: 0, count: 0 };
      deptCGPA[dept].sum += Number(s.CGPA) || 0;
      deptCGPA[dept].count++;
    });

    var deptLabels = Object.keys(deptCGPA);
    var deptValues = deptLabels.map(function(d) {
      return Math.round((deptCGPA[d].sum / deptCGPA[d].count) * 100) / 100;
    });

    var attTrend = getAttendanceTrend_(attRows);
    var placementStats = getPlacementStats_(placements);
    var backlogAnalysis = getBacklogAnalysis_(students);

    return success_({
      welcome: session.name,
      role: formatRole_(session.role),
      department: session.scopeDept === 'ALL' ? 'All Departments' : session.scopeDept,
      cards: {
        totalStudents: totalStudents,
        avgCGPA: avgCGPA,
        studentsWithBacklogs: backlogCount,
        placementCount: placements.length,
        avgAttendance: avgAttendance,
        feePending: feePending,
        trainingCount: trainingCount
      },
      charts: {
        deptCGPA: { labels: deptLabels, values: deptValues },
        attendanceTrend: attTrend,
        placementStats: placementStats,
        backlogAnalysis: backlogAnalysis
      }
    });
  } catch (e) {
    return error_(e.message);
  }
}

function formatRole_(role) {
  var map = {
    principal: 'Principal',
    hod: 'HOD',
    dept_admin: 'Department Admin',
    placement_officer: 'Placement Officer',
    institute_admin: 'Institute Admin'
  };
  return map[role] || role;
}

function getAttendanceTrend_(attRows) {
  var monthMap = {};
  attRows.forEach(function(r) {
    var month = String(r.Month || 'Unknown');
    if (!monthMap[month]) monthMap[month] = { sum: 0, count: 0 };
    monthMap[month].sum += Number(r.Percentage) || 0;
    monthMap[month].count++;
  });
  var labels = Object.keys(monthMap).sort();
  var values = labels.map(function(m) {
    return Math.round((monthMap[m].sum / monthMap[m].count) * 100) / 100;
  });
  return { labels: labels, values: values };
}

function getPlacementStats_(placements) {
  var placed = 0, intern = 0, notPlaced = 0;
  placements.forEach(function(p) {
    var status = String(p.Status || '').toLowerCase();
    var type = String(p['Offer_Type '] || p.Offer_Type || '').toLowerCase();
    if (status.indexOf('placed') !== -1 || status.indexOf('offer') !== -1) {
      if (type.indexOf('intern') !== -1) intern++;
      else placed++;
    } else {
      notPlaced++;
    }
  });
  return {
    labels: ['Full Time', 'Internship', 'Other'],
    values: [placed, intern, Math.max(0, placements.length - placed - intern)]
  };
}

function getBacklogAnalysis_(students) {
  var ranges = { '0': 0, '1': 0, '2': 0, '3+': 0 };
  students.forEach(function(s) {
    var b = Number(s.Backlogs) || 0;
    if (b === 0) ranges['0']++;
    else if (b === 1) ranges['1']++;
    else if (b === 2) ranges['2']++;
    else ranges['3+']++;
  });
  return {
    labels: ['No Backlogs', '1 Backlog', '2 Backlogs', '3+ Backlogs'],
    values: [ranges['0'], ranges['1'], ranges['2'], ranges['3+']]
  };
}

function getDepartments(sessionId) {
  try {
    requireSession_(sessionId);
    var data = getSheetData_(SHEETS.ROSTERS);
    var depts = {};
    data.rows.forEach(function(r) {
      if (r.Department) depts[r.Department] = true;
    });
    return success_({ departments: Object.keys(depts).sort() });
  } catch (e) {
    return error_(e.message);
  }
}

function getFilterOptions(sessionId) {
  try {
    var session = requireSession_(sessionId);
    var rosterData = getSheetData_(SHEETS.ROSTERS);
    var students = filterByScope_(session, rosterData.rows);
    var years = {}, sections = {}, semesters = {};
    students.forEach(function(s) {
      if (s.Year) years[s.Year] = true;
      if (s.Section) sections[s.Section] = true;
    });
    var subData = getSheetData_(SHEETS.SUBJECTS);
    subData.rows.forEach(function(s) {
      if (s.Semester) semesters[s.Semester] = true;
    });
    return success_({
      years: Object.keys(years).sort(),
      sections: Object.keys(sections).sort(),
      semesters: Object.keys(semesters).sort()
    });
  } catch (e) {
    return error_(e.message);
  }
}
