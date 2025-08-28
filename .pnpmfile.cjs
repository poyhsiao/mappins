// .pnpmfile.cjs
// This file is used to modify the dependencies of packages in the pnpm workspace

module.exports = {
  hooks: {
    // This hook is called after a package is installed
    afterAllResolved: (lockfile) => {
      // You can modify the lockfile here if needed
      return lockfile;
    },
    
    // This hook is called before a package is installed
    readPackage: (pkg) => {
      // You can modify the package.json of a package before it's installed
      return pkg;
    }
  }
};