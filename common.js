async function saveReportToPDF() {
  const html = document.documentElement.outerHTML;
  const reportType = document.title;

  try {
    const response = await fetch("http://localhost:5000/submit-report", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ html, reportType })
    });

    const data = await response.json();

    if (response.ok) {
      const fileUrl = `http://localhost:5000/get-pdf/${data.fileId}`;
      alert(`✅ PDF saved successfully!\n📁 File ID: ${data.fileId}`);
      
      // 👉 Automatically open the generated PDF
      window.open(fileUrl, "_blank");
    } else {
      alert(`❌ Failed to save PDF:\n${data.error}`);
    }

  } catch (err) {
    alert(`❌ Network error:\n${err.message}`);
  }
}

function initReportPage() {
  const btn = document.getElementById("btnSave");
  if (btn) {
    btn.addEventListener("click", saveReportToPDF);
  } else {
    console.warn("⚠️ Save button with ID 'btnSave' not found.");
  }
}

// Run after DOM fully loads
window.onload = initReportPage;