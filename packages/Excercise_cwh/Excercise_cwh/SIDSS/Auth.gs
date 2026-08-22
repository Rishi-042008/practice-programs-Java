/**
 * SIDSS - Authentication Module
 */

function loginUser(email, password) {
  try {
    var normEmail = normalizeEmail_(email);
    var data = getSheetData_(SHEETS.USERS);
    var user = null;

    for (var i = 0; i < data.rows.length; i++) {
      var row = data.rows[i];
      if (normalizeEmail_(row.Email) === normEmail && String(row.Password) === String(password)) {
        user = row;
        break;
      }
    }

    if (!user) {
      return error_('Invalid Email or Password');
    }

    var role = normalizeRole_(user.Role);
    var validRoles = [
      ROLES.PRINCIPAL, ROLES.HOD, ROLES.DEPT_ADMIN,
      ROLES.PLACEMENT_OFFICER, ROLES.INSTITUTE_ADMIN
    ];
    if (validRoles.indexOf(role) === -1) {
      return error_('Invalid user role configured');
    }

    var sessionId = generateSessionId_();
    var sessionUser = {
      email: user.Email,
      name: user.Name,
      role: role,
      scopeDept: user.Scope_Dept || 'ALL'
    };
    setSession_(sessionId, sessionUser);

    logAudit(sessionId, 'LOGIN', SHEETS.USERS, 0, '', sessionUser.email);

    return success_({
      sessionId: sessionId,
      user: sessionUser
    }, 'Login successful');
  } catch (e) {
    return error_(e.message);
  }
}

function logoutUser(sessionId) {
  try {
    var session = getSession_(sessionId);
    if (session) {
      logAudit(sessionId, 'LOGOUT', SHEETS.USERS, 0, '', session.email);
    }
    destroySession_(sessionId);
    return success_({}, 'Logged out successfully');
  } catch (e) {
    return error_(e.message);
  }
}

function validateSession(sessionId) {
  try {
    var session = getSession_(sessionId);
    if (!session) return error_('Session expired');
    return success_({ user: session });
  } catch (e) {
    return error_(e.message);
  }
}

function getMenuForRole(sessionId) {
  try {
    var session = requireSession_(sessionId);
    var role = normalizeRole_(session.role);
    var menus = [];

    var allMenus = [
      { id: 'dashboard', label: 'Dashboard', icon: 'bi-speedometer2', roles: ['all'] },
      { id: 'admissions', label: 'Admissions', icon: 'bi-person-plus', roles: [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL] },
      { id: 'students', label: 'Students', icon: 'bi-people', roles: ['all'] },
      { id: 'subjects', label: 'Subjects', icon: 'bi-book', roles: ['all'] },
      { id: 'academics', label: 'Academics', icon: 'bi-mortarboard', roles: [ROLES.DEPT_ADMIN, ROLES.HOD, ROLES.PRINCIPAL, ROLES.INSTITUTE_ADMIN] },
      { id: 'attendance', label: 'Attendance', icon: 'bi-calendar-check', roles: [ROLES.DEPT_ADMIN, ROLES.HOD, ROLES.PRINCIPAL, ROLES.INSTITUTE_ADMIN] },
      { id: 'fees', label: 'Fee Details', icon: 'bi-currency-rupee', roles: [ROLES.DEPT_ADMIN, ROLES.INSTITUTE_ADMIN, ROLES.PRINCIPAL] },
      { id: 'training', label: 'Training', icon: 'bi-laptop', roles: [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL] },
      { id: 'skills', label: 'Skills', icon: 'bi-award', roles: [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL] },
      { id: 'placement', label: 'Placement', icon: 'bi-briefcase', roles: [ROLES.PLACEMENT_OFFICER, ROLES.PRINCIPAL] },
      { id: 'reports', label: 'Reports', icon: 'bi-file-earmark-bar-graph', roles: ['all'] },
      { id: 'audit', label: 'Audit Log', icon: 'bi-shield-check', roles: [ROLES.PRINCIPAL, ROLES.HOD, ROLES.INSTITUTE_ADMIN] },
      { id: 'editRequests', label: 'Edit Requests', icon: 'bi-pencil-square', roles: [ROLES.HOD, ROLES.PRINCIPAL] }
    ];

    allMenus.forEach(function(m) {
      if (m.roles.indexOf('all') !== -1 || m.roles.indexOf(role) !== -1) {
        menus.push(m);
      }
    });

    if (role === ROLES.PLACEMENT_OFFICER) {
      menus = menus.filter(function(m) {
        return ['dashboard', 'training', 'skills', 'placement', 'reports'].indexOf(m.id) !== -1;
      });
    }

    return success_({ menus: menus, user: session });
  } catch (e) {
    return error_(e.message);
  }
}

function requireRole_(sessionId, allowedRoles) {
  var session = requireSession_(sessionId);
  var role = normalizeRole_(session.role);
  if (allowedRoles.indexOf(role) === -1 && allowedRoles.indexOf('all') === -1) {
    throw new Error('Access denied for your role');
  }
  return session;
}
