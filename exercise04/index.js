// Virtual keyboard app 
(function () {
  // Ensure body minimum height for layout
  document.body.style.minHeight = "100vh";

  // Use existing elements in the HTML
  const output = document.getElementById("output");
  const keyboard = document.getElementById("keyboard");
  if (!output || !keyboard) {
    console.error("Missing #output or #keyboard in HTML.");
    return;
  }

  // Build keys A-Z
  const letters = Array.from({ length: 26 }, (_, i) =>
    String.fromCharCode(65 + i)
  );

  function makeKey(label, extraClass) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "key" + (extraClass ? " " + extraClass : "");
    btn.textContent = label;
    btn.dataset.key = label;
    return btn;
  }

  // Insert character at caret / replace selection
  function insertAtCaret(text) {
    const start = output.selectionStart ?? output.value.length;
    const end = output.selectionEnd ?? output.value.length;
    const before = output.value.slice(0, start);
    const after = output.value.slice(end);
    output.value = before + text + after;
    const pos = start + text.length;
    output.setSelectionRange(pos, pos);
    output.focus();
  }

  // Create letter keys and append
  letters.forEach((ch) => {
    const k = makeKey(ch);
    k.addEventListener("click", () => insertAtCaret(ch));
    keyboard.appendChild(k);
  });

  // Delete key 
  const del = makeKey("Xóa", "delete");
  del.addEventListener("click", () => {
    const start = output.selectionStart ?? output.value.length;
    const end = output.selectionEnd ?? output.value.length;
    if (start !== end) {
      // remove selection
      const before = output.value.slice(0, start);
      const after = output.value.slice(end);
      output.value = before + after;
      output.setSelectionRange(start, start);
    } else if (start > 0) {
      const before = output.value.slice(0, start - 1);
      const after = output.value.slice(end);
      const pos = start - 1;
      output.value = before + after;
      output.setSelectionRange(pos, pos);
    }
    output.focus();
  });

  keyboard.appendChild(del);

  // Allow normal typing into textarea as well
  output.addEventListener("keydown", () => {});
})();
