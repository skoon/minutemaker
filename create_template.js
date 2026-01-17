const { PDFDocument, rgb } = require('pdf-lib');
const fs = require('fs');

async function createTemplate() {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 800]);
    const form = pdfDoc.getForm();

    page.drawText('Meeting Minutes Template', { x: 50, y: 750, size: 24 });

    // Members
    page.drawText('Members:', { x: 50, y: 700, size: 14 });
    for (let i = 0; i < 5; i++) {
        const y = 680 - (i * 30);
        const fieldName = `Member${i + 1}`;
        page.drawText(`${fieldName}:`, { x: 50, y: y, size: 10 });
        const field = form.createTextField(fieldName);
        field.setText('');
        field.addToPage(page, { x: 150, y: y, width: 200, height: 20 });
    }

    // Agenda
    page.drawText('Agenda Items:', { x: 50, y: 530, size: 14 });
    for (let i = 0; i < 5; i++) {
        const y = 510 - (i * 30);
        const fieldName = `Agenda${i + 1}`;
        page.drawText(`${fieldName}:`, { x: 50, y: y, size: 10 });
        const field = form.createTextField(fieldName);
        field.setText('');
        field.addToPage(page, { x: 150, y: y, width: 300, height: 20 });
    }

    // Actions
    page.drawText('Action Items:', { x: 50, y: 360, size: 14 });
    for (let i = 0; i < 5; i++) {
        const y = 340 - (i * 30);
        const fieldName = `Action${i + 1}`;
        page.drawText(`${fieldName}:`, { x: 50, y: y, size: 10 });
        const field = form.createTextField(fieldName);
        field.setText('');
        field.addToPage(page, { x: 150, y: y, width: 300, height: 20 });
    }

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync('template.pdf', pdfBytes);
    console.log('Template created: template.pdf');
}

createTemplate().catch(err => console.log(err));
