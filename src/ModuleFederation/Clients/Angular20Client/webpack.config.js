const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'Angular20Client',

  exposes: {
    './TeamListComponent': './src/app/components/team-list.component.ts',
    './SdlcToolsComponent': './src/app/components/sdlc-tools.component.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

});
