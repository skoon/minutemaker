const { PDFDocument } = require('pdf-lib');
const fs = require('fs');

async function fillPdf() {
    try {
        // Read files
        const minutesData = JSON.parse(fs.readFileSync('minutes.json', 'utf8'));
        const templateBytes = fs.readFileSync('template.pdf');

        // Load PDF
        const pdfDoc = await PDFDocument.load(templateBytes);
        const form = pdfDoc.getForm();

        // Helper to fill fields
        const fillFields = (items) => {
            items.forEach(item => {
                if (item.fieldName && item.text) {
                    try {
                        const field = form.getTextField(item.fieldName);
                        field.setText(item.text);
                        console.log(`Filled field '${item.fieldName}' with '${item.text}'`);
                    } catch (e) {
                        console.warn(`Field '${item.fieldName}' not found in PDF template.`);
                    }
                }
            });
        };

        // Fill data
        fillFields(minutesData.members);
        fillFields(minutesData.agendaItems);
        fillFields(minutesData.actionItems);

        // Save result
        const pdfBytes = await pdfDoc.save();
        fs.writeFileSync('filled_minutes.pdf', pdfBytes);
        console.log('PDF filled successfully: filled_minutes.pdf');

    } catch (error) {
        console.error('Error filling PDF:', error);
    }
}

fillPdf();
