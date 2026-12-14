function editMode(element, hexmap) {
    if (element.id) {
        if (element.id === "hexmap-header") {
            return editHexmapHeaderHtml(element, hexmap);
        } else if (element.id === "hexmap-info") {
            return editHexmapInfoHtml(element, hexmap);
        }
    } 
    if (element.classList.contains("hex-info")) {
        return editHexInfoHtml(element, hexmap);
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
    descInput.value = desc;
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
    const detailsInput = document.createElement('textarea')
    const submitButton = document.createElement('input');
    
    form.id = "edit-form";
    form.classList.add("edit-hexmap-details-form");
    detailsLabel.htmlFor = "details-input";
    detailsLabel.innerText = "Details";
    detailsInput.id = "details-input";
    detailsInput.value = details;
    detailsInput.rows = '20';
    submitButton.id = "submit-edits-button";
    submitButton.type = "submit";
    submitButton.value = "Update";

    form.append(detailsLabel, detailsInput, submitButton)

    return form;
}

function editHexInfoHtml(element, hexmap) {
    const hex = hexmap.getHex([
        +element.id.split('-')[2],
        +element.id.split('-')[3]
    ]);
    const name = hex.getHexName();
    const description = hex.getHexDesc();
    const terrain = hex.getHexTerrain();
    const details = hex.getHexDetails();

    const form = document.createElement('form');
    const nameLabel = document.createElement('label');
    const nameInput = document.createElement('input');
    const terrainLabel = document.createElement('label');
    const terrainInput = document.createElement('select');
    const descriptionLabel = document.createElement('label');
    const descriptionInput = document.createElement('textarea');
    const detailsLabel = document.createElement('label');
    const detailsInput = document.createElement('textarea');
    const submitButton = document.createElement('input');

    form.id = "edit-form";
    form.classList.add("edit-hex-form");
    form.classList.add(`${hex.getHexColumn()}-${hex.getHexRow()}`);
    nameLabel.htmlFor = "name-input";
    nameLabel.innerText = "Name";
    nameInput.id = "name-input";
    nameInput.type = "text";
    nameInput.value = name;
    terrainLabel.htmlFor = "terrain-input";
    terrainLabel.innerText = "Terrain";
    for (const terrain of hexmap.getTerrain()) {
        const terrainOption = document.createElement('option');
        terrainOption.value = terrain;
        terrainOption.innerText = terrain;
        if (terrain === hex.getHexTerrain()) {
            terrainOption.selected = "selected";
        }
        terrainInput.appendChild(terrainOption);
    }
    descriptionLabel.htmlFor = "description-input";
    descriptionLabel.innerText = "Description";
    descriptionInput.id = "description-input";
    descriptionInput.value = description;
    descriptionInput.rows = "10";
    detailsLabel.htmlFor = "details-input";
    detailsLabel.innerText = "Details";
    detailsInput.id = "details-input";
    detailsInput.value = details;
    detailsInput.rows = "20";
    submitButton.id = "submit-edits-button";
    submitButton.type = "submit";
    submitButton.value = "Update";

    form.append(
        nameLabel, nameInput,
        terrainLabel, terrainInput,
        descriptionLabel, descriptionInput,
        detailsLabel, detailsInput,
        submitButton,
    );

    return form;
}

function submitEdit(element, hexmap) {
    if (element.classList.contains("edit-hexmap-form")) {
        return editHexmap(element, hexmap);
    } else if (element.classList.contains("edit-hexmap-details-form")) {
        return editHexmapDetails(element, hexmap);
    } else if (element.classList.contains("edit-hex-form")) {
        return editHex(element, hexmap);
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

function editHex(element, hexmap) {
    const hex = hexmap.getHex([
        +element.classList[1].split('-')[0],
        +element.classList[1].split('-')[1]
    ]);
    hex.setName(element[0].value);
    hex.setTerrain(element[1].value);
    hex.setDescription(element[2].value);
    hex.setDetails(element[3].value);
}

export { editMode, submitEdit };
