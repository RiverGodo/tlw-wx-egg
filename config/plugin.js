'use strict';

// had enabled by egg
// exports.static = true;
exports.security = {
    xframe: {
        enable: false,
    },
};
exports.assets = {
    enable: false,
    package: 'egg-mysql',
};
exports.ejs = {
    enable: true,
    package: 'egg-view-ejs',
};
exports.logrotator = {
    enable: true,
    package: 'egg-logrotator',
};

