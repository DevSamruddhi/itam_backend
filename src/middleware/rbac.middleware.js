// middleware/rbac.middleware.js

const checkPermission = (requiredPermission) => {
  return async (req, res, next) => {
    try {
      // User and Role are expected to be attached to req by JWT auth middleware
      const user = req.user; 
      if (!user || !user.role) {
        return res.status(403).json({ message: 'Access Denied: Role context missing' });
      }

      const permissions = user.role.permissions || [];
      if (!permissions.includes(requiredPermission)) {
        return res.status(403).json({ message: 'Forbidden: Insufficient privileges' });
      }

      next();
    } catch (error) {
      res.status(500).json({ message: 'Authorization evaluation error', error: error.message });
    }
  };
};

module.exports = { checkPermission };