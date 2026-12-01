const ts = require("typescript");

module.exports = {
	process(sourceText, sourcePath) {
		const isTsx = sourcePath.endsWith(".tsx");
		const output = ts.transpileModule(sourceText, {
			fileName: sourcePath,
			compilerOptions: {
				module: ts.ModuleKind.CommonJS,
				target: ts.ScriptTarget.ES2022,
				jsx: ts.JsxEmit.ReactJSX,
				esModuleInterop: true,
			},
		});

		return {
			code: output.outputText,
		};
	},
};
