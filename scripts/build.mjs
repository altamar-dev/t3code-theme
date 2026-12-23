// Builds Altamar.json and Altamar-No-Ship.json (T3 Code) and vscode/themes/*.json from src/. Usage: bun run build
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path) => readFileSync(root + path);
const write = (path, value) => writeFileSync(root + path, JSON.stringify(value, null, '\t') + '\n');
const { ui, syntax, ansi } = JSON.parse(read('src/palette.json'));

// T3 Code: colors, code highlighting and, in the main theme, the sidebar art.
const base = read('src/base.css').toString().trim();
const sidebar = read('src/sidebar.css')
	.toString()
	.trim()
	.replace(/\{\{([\w-]+)\}\}/g, (_, name) => `data:image/png;base64,${read(`src/art/${name}.png`).toString('base64')}`);

const italic = (color) => ({ color, font_style: 'italic' });
const t3Syntax = (s) => ({
	foreground: { color: s.foreground },
	comment: italic(s.comment),
	string: { color: s.string },
	'string.escape': { color: s.escape },
	'string.regex': { color: s.escape },
	number: { color: s.number },
	boolean: { color: s.number },
	constant: { color: s.number },
	keyword: { color: s.keyword },
	operator: { color: s.operator },
	function: { color: s.function },
	type: { color: s.type },
	variable: { color: s.variable },
	'variable.parameter': { color: s.parameter },
	'variable.special': { color: s.special },
	property: { color: s.property },
	punctuation: { color: s.operator },
	tag: { color: s.tag },
	attribute: { color: s.attribute },
	namespace: { color: s.type },
	title: { color: s.keyword, font_weight: 700 },
	emphasis: { font_style: 'italic' },
	'emphasis.strong': { font_weight: 700 },
	link_uri: { color: s.link },
	'text.literal': { color: s.string }
});

const t3Theme = (id, name, css) => ({
	version: 1,
	id,
	name,
	appearance: 'dark',
	colors: ui.dark,
	variants: { light: ui.light },
	syntax: { dark: t3Syntax(syntax.dark), light: t3Syntax(syntax.light) },
	css
});

write('Altamar.json', t3Theme('altamar', 'Altamar', `${base}\n${sidebar}`));
write('Altamar-No-Ship.json', t3Theme('altamar-no-ship', 'Altamar No Ship', base));

// VS Code family: colors and highlighting only.
const ANSI = ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White'];

function vscodeTheme(mode) {
	const c = ui[mode];
	const s = syntax[mode];
	const rule = (scope, foreground, fontStyle) => ({
		scope,
		settings: { ...(foreground && { foreground }), ...(fontStyle && { fontStyle }) }
	});
	return {
		$schema: 'vscode://schemas/color-theme',
		name: mode === 'dark' ? 'Altamar Dark' : 'Altamar Light',
		type: mode,
		semanticHighlighting: true,
		colors: {
			foreground: c.text,
			descriptionForeground: c.textMuted,
			disabledForeground: c.placeholder,
			errorForeground: c.error,
			focusBorder: c.focus,
			'icon.foreground': c.textMuted,
			'widget.border': c.border,
			'selection.background': c.terminalSelection,
			'textLink.foreground': c.accent,
			'textLink.activeForeground': c.accent,
			'textCodeBlock.background': c.codeBackground,
			'textPreformat.foreground': c.codeForeground,
			'textPreformat.background': c.codeBackground,
			'editor.background': c.canvas,
			'editor.foreground': s.foreground,
			'editorCursor.foreground': c.terminalCursor,
			'editorLineNumber.foreground': c.placeholder,
			'editorLineNumber.activeForeground': c.text,
			'editor.lineHighlightBackground': c.muted + '80',
			'editor.selectionBackground': c.accent + '40',
			'editor.inactiveSelectionBackground': c.accent + '26',
			'editor.wordHighlightBackground': c.accent + '26',
			'editor.wordHighlightStrongBackground': c.accent + '33',
			'editor.findMatchBackground': c.accent + '80',
			'editor.findMatchHighlightBackground': c.accent + '40',
			'editorIndentGuide.background1': c.border,
			'editorIndentGuide.activeBackground1': c.placeholder,
			'editorBracketMatch.background': c.accent + '26',
			'editorBracketMatch.border': c.accent,
			...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [`editorBracketHighlight.foreground${n}`, [s.operator, s.keyword, s.type][(n - 1) % 3]])),
			'editorBracketHighlight.unexpectedBracket.foreground': c.error,
			'editorWidget.background': c.surfaceOverlay,
			'editorWidget.border': c.border,
			'editorHoverWidget.background': c.surfaceOverlay,
			'editorHoverWidget.border': c.border,
			'editorSuggestWidget.background': c.surfaceOverlay,
			'editorSuggestWidget.border': c.border,
			'editorSuggestWidget.selectedBackground': c.sidebarRowActive,
			'editorSuggestWidget.highlightForeground': c.accent,
			'editorError.foreground': c.error,
			'editorWarning.foreground': c.warning,
			'editorInfo.foreground': c.accent,
			'editorGutter.addedBackground': c.update,
			'editorGutter.modifiedBackground': c.accent,
			'editorGutter.deletedBackground': c.error,
			'diffEditor.insertedTextBackground': c.update + '26',
			'diffEditor.removedTextBackground': c.error + '26',
			'sideBar.background': c.sidebar,
			'sideBar.foreground': c.sidebarForeground,
			'sideBar.border': c.sidebarBorder,
			'sideBarTitle.foreground': c.sidebarForeground,
			'sideBarSectionHeader.background': c.sidebar,
			'sideBarSectionHeader.foreground': c.sidebarMutedForeground,
			'activityBar.background': c.chrome,
			'activityBar.foreground': c.accent,
			'activityBar.inactiveForeground': c.iconMuted,
			'activityBar.border': c.sidebarBorder,
			'activityBarBadge.background': c.accent,
			'activityBarBadge.foreground': c.accentForeground,
			'badge.background': c.accent,
			'badge.foreground': c.accentForeground,
			'list.activeSelectionBackground': c.sidebarRowActive,
			'list.activeSelectionForeground': c.sidebarForeground,
			'list.inactiveSelectionBackground': c.sidebarRowSelected,
			'list.hoverBackground': c.sidebarRowHover,
			'list.highlightForeground': c.accent,
			'gitDecoration.addedResourceForeground': c.update,
			'gitDecoration.untrackedResourceForeground': c.update,
			'gitDecoration.modifiedResourceForeground': c.warning,
			'gitDecoration.deletedResourceForeground': c.error,
			'gitDecoration.ignoredResourceForeground': c.placeholder,
			'titleBar.activeBackground': c.chrome,
			'titleBar.activeForeground': c.text,
			'titleBar.inactiveBackground': c.chrome,
			'titleBar.inactiveForeground': c.textMuted,
			'titleBar.border': c.toolbarBorder,
			'editorGroupHeader.tabsBackground': c.chrome,
			'editorGroup.border': c.border,
			'tab.activeBackground': c.canvas,
			'tab.activeForeground': c.text,
			'tab.activeBorderTop': c.accent,
			'tab.inactiveBackground': c.chrome,
			'tab.inactiveForeground': c.textMuted,
			'tab.border': c.border,
			'statusBar.background': c.chrome,
			'statusBar.foreground': c.textMuted,
			'statusBar.border': c.border,
			'statusBar.debuggingBackground': c.accent,
			'statusBar.debuggingForeground': c.accentForeground,
			'statusBarItem.remoteBackground': c.accent,
			'statusBarItem.remoteForeground': c.accentForeground,
			'panel.background': c.terminalBackground,
			'panel.border': c.border,
			'panelTitle.activeForeground': c.text,
			'panelTitle.activeBorder': c.accent,
			'panelTitle.inactiveForeground': c.textMuted,
			'input.background': c.surfaceRaised,
			'input.foreground': c.text,
			'input.border': c.input,
			'input.placeholderForeground': c.placeholder,
			'dropdown.background': c.surfaceOverlay,
			'dropdown.foreground': c.text,
			'dropdown.border': c.border,
			'button.background': c.accent,
			'button.foreground': c.accentForeground,
			'button.hoverBackground': mode === 'dark' ? '#b4bdff' : '#22307f',
			'button.secondaryBackground': c.secondary,
			'button.secondaryForeground': c.secondaryForeground,
			'menu.background': c.surfaceOverlay,
			'menu.foreground': c.text,
			'menu.selectionBackground': c.sidebarRowActive,
			'menu.selectionForeground': c.text,
			'quickInput.background': c.surfaceOverlay,
			'quickInput.foreground': c.text,
			'notifications.background': c.surfaceOverlay,
			'notifications.foreground': c.text,
			'progressBar.background': c.accent,
			'scrollbarSlider.background': c.terminalScrollbar + '99',
			'scrollbarSlider.hoverBackground': c.terminalScrollbarHover + '99',
			'scrollbarSlider.activeBackground': c.terminalScrollbarHover,
			'terminal.background': c.terminalBackground,
			'terminal.foreground': c.terminalForeground,
			'terminalCursor.foreground': c.terminalCursor,
			'terminal.selectionBackground': c.terminalSelection,
			...Object.fromEntries(ansi[mode].map((hex, i) => [`terminal.ansi${i > 7 ? 'Bright' : ''}${ANSI[i % 8]}`, hex]))
		},
		tokenColors: [
			rule(['comment', 'punctuation.definition.comment'], s.comment, 'italic'),
			rule(['string', 'markup.inline.raw'], s.string),
			rule(['constant.character.escape', 'string.regexp'], s.escape),
			rule(['constant', 'constant.numeric', 'constant.language'], s.number),
			rule(['keyword', 'storage', 'storage.type'], s.keyword),
			rule(['keyword.operator', 'punctuation'], s.operator),
			rule(['keyword.operator.new', 'keyword.operator.expression'], s.keyword),
			rule(['entity.name.function', 'support.function'], s.function),
			rule(['entity.name.type', 'entity.name.class', 'entity.name.namespace', 'support.type', 'support.class'], s.type),
			rule(['variable', 'variable.other.readwrite'], s.variable),
			rule(['variable.parameter'], s.parameter),
			rule(['variable.language'], s.special),
			rule(['variable.other.property', 'support.type.property-name', 'meta.object-literal.key'], s.property),
			rule(['entity.name.tag'], s.tag),
			rule(['entity.other.attribute-name'], s.attribute),
			rule(['markup.heading'], s.keyword, 'bold'),
			rule(['markup.bold'], undefined, 'bold'),
			rule(['markup.italic'], undefined, 'italic'),
			rule(['markup.underline.link'], s.link),
			rule(['markup.inserted'], c.update),
			rule(['markup.deleted'], c.error)
		]
	};
}

write('vscode/themes/altamar-dark-color-theme.json', vscodeTheme('dark'));
write('vscode/themes/altamar-light-color-theme.json', vscodeTheme('light'));
console.log('Built 2 T3 Code themes and 2 VS Code themes');
