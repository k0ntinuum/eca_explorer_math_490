
function download() {
    let file = new File([text_data], 'new-note.txt', { type: 'text/plain',});
    const link = document.createElement('a')
    const url = URL.createObjectURL(file)
  
    link.href = url
    link.download = file.name
    document.body.appendChild(link)
    link.click()
  
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
}

//   function saveTextAsFile(data, filename, type) {
//     const blob = new Blob([data], { type: type });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = filename;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
// }
// function download() {
//     save_text(data, "ca.txt", "text/plain");
//   }