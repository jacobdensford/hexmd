function editMode(element, hexmap) {
    if (element.id) {
        if (element.id === "hexmap-header") {
            return editHexmapHeaderHtml(element, hexmap);
        } else if (element.id === "hexmap-info") {
            return editHexmapInfoHtml(element, hexmap);
        }
    } 
    if (element.classList.contains("hex-info")) {
        const hex = hexmap.getHex([
            +element.id.split('-')[2],
            +element.id.split('-')[3]
        ]);
        return editHexInfoHtml(element, hex);
    }
    return null;
}

function editHexmapHeaderHtml(element, hexmap) {
    const name = hexmap.getName();
    const desc = hexmap.getDescription();
    const columns = hexmap.getColumns();
    const rows = hexmap.getRows();
    const scale = hexmap.getScale();

    const form = document.createElement('form');
    const nameLabel = document.createElement('label');
    const nameInput = document.createElement('input');
    const descLabel = document.createElement('label');
    const descInput = document.createElement('textarea');
    const columnsLabel = document.createElement('label');
    const columnsInput = document.createElement('input');
    const rowsLabel = document.createElement('label');
    const rowsInput = document.createElement('input');
    const scaleLabel = document.createElement('label');
    const scaleInput = document.createElement('input');
    const submitButton = document.createElement('input');
    
    form.id = "edit-form";
    form.classList.add("edit-hexmap-form");
    nameLabel.htmlFor = "name-input";
    nameLabel.innerText = "Title";
    nameInput.id = "name-input";
    nameInput.type = "text";
    nameInput.value = name;
    descLabel.htmlFor = "desc-input";
    descLabel.innerText = "Description";
    descInput.id = "desc-input";
    descInput.innerText = desc;
    columnsLabel.htmlFor = "columns-input";
    columnsLabel.innerText = "Columns";
    columnsInput.id = "columns-input";
    columnsInput.type = "number";
    columnsInput.value = columns;
    columnsInput.min = "1";
    columnsInput.max = "50";
    rowsLabel.htmlFor = "rows-input";
    rowsLabel.innerText = "Rows";
    rowsInput.id = "rows-input";
    rowsInput.type = "number";
    rowsInput.value = rows;
    rowsInput.min = "1";
    rowsInput.max = "50";
    scaleLabel.htmlFor = "scale-input";
    scaleLabel.innerText = "Scale";
    scaleInput.id = "scale-input";
    scaleInput.type = "text";
    scaleInput.value = scale;
    submitButton.id = "submit-edits-button";
    submitButton.type = "submit";
    submitButton.value = "Update";

    form.append(
        nameLabel, nameInput,
        descLabel, descInput,
        columnsLabel, columnsInput,
        rowsLabel, rowsInput,
        scaleLabel, scaleInput,
        submitButton
    );

    return form;
}

function editHexmapInfoHtml(element, hexmap) {
    const details = hexmap.getDetails();

    const form = document.createElement('form');
    const detailsLabel = document.createElement('label');
    const detailsInput = document.createElement('textarea');
    const submitButton = document.createElement('input');
    
    form.id = "edit-form";
    form.classList.add("edit-hexmap-details-form");
    detailsLabel.htmlFor = "details-input";
    detailsLabel.innerText = "Hexmap Details";
    detailsInput.id = "details-input";
    detailsInput.innerText = details;
    submitButton.id = "submit-edits-button";
    submitButton.type = "submit";
    submitButton.value = "Update";

    form.append(detailsLabel, detailsInput, submitButton)

    return form;
}

function editHexInfoHtml() {

}

function submitEdit(element, hexmap) {
    if (element.classList.contains("edit-hexmap-form")) {
        return editHexmap(element, hexmap);
    } else if (element.classList.contains("edit-hexmap-details-form")) {
        return editHexmapDetails(element, hexmap);
    }
    return hexmap;
}

function editHexmap(element, hexmap) {
    hexmap.setName(element[0].value);
    hexmap.setDescription(element[1].value);
    hexmap.setColumns(+element[2].value);
    hexmap.setRows(+element[3].value);
    hexmap.setScale(element[4].value);
}

function editHexmapDetails(element, hexmap) {
    hexmap.setDetails(element[0].value);
}

export { editMode, submitEdit };
