export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `User role ${req.user.role} is not authorized to access this route`,
      });
    }
    next();
  };
};

export const authorizePatientAccess = (req, res, next) => {
  const user = req.user;
  
  // Admin can access all
  if (user.role === 'admin') return next();
  
  // Doctor can access their patients
  if (user.role === 'doctor') {
    // This will be handled in controllers
    return next();
  }
  
  // Receptionist can access all patients
  if (user.role === 'receptionist') return next();
  
  // Lab staff can access patients they have reports for
  if (user.role === 'lab_staff') return next();
  
  return res.status(403).json({
    message: 'Not authorized to access patient data',
  });
};