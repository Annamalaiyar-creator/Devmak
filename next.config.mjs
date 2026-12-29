// "export" writes plain files to the "out" folder, ready for any web host.
export default { output: 'export', trailingSlash: true, turbopack: { root: import.meta.dirname } };
