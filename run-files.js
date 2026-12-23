// Each selected C tab is an independent program. Include header tabs, not other C programs.
function filesForRun(workspace) {
  const selected = workspace.file;
  if (!selected || !selected.endsWith('.c') || !Object.hasOwn(workspace.files, selected)) return null;

  const files = { 'main.c': workspace.files[selected] };
  for (const [name, content] of Object.entries(workspace.files)) {
    if (name.endsWith('.h')) files[name] = content;
  }
  return files;
}
