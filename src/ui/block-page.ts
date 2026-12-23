// 盖一个看不见的模态对话框，页面上别的东西（画布、状态栏、窗口）都点不到。新写的。

/** 返回拿掉它的办法。 */
export function blockPage(document: Document): () => void {
  const dialog = document.createElement('dialog');
  dialog.className = 'switching-block';
  dialog.setAttribute('closedby', 'none');
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
  });
  document.body.append(dialog);
  dialog.showModal();
  return () => {
    dialog.remove();
  };
}
