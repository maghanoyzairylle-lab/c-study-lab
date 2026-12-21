// Build the exact translation unit that should run for a selected playground tab.
function filesForRun(workspace) {
  if (workspace.id !== 'playground') return { ...workspace.files };

  const selected = workspace.file;
  if (!selected || !selected.endsWith('.c') || !Object.hasOwn(workspace.files, selected)) return null;

  const files = { 'main.c': workspace.files[selected] };
  for (const [name, content] of Object.entries(workspace.files)) {
    if (name.endsWith('.h')) files[name] = content;
  }
  return files;
}
