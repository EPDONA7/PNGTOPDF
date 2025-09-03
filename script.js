const { jsPDF } = window.jspdf;

const pngInput = document.getElementById('png-input');
const convertBtn = document.getElementById('convert-btn');
const qualitySelect = document.getElementById('quality-select');

convertBtn.addEventListener('click', () => {
    if (pngInput.files.length === 0) {
        alert('Please select a PNG file first.');
        return;
    }

    const file = pngInput.files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
        const imgData = event.target.result;
        const img = new Image();
        img.src = imgData;

        img.onload = () => {
            const pdf = new jsPDF();
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
            const quality = qualitySelect.value;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, quality);
            pdf.save('converted.pdf');
        };
    };

    reader.readAsDataURL(file);
});
