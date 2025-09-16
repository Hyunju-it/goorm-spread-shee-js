class SpreadSheet {
    constructor() {
        this.rows = 20;
        this.cols = 10;
        this.data = {};
        this.currentCell = null;

        this.init();
        this.bindEvents();
    }

    init() {
        this.createColumnHeaders();
        this.createRowHeaders();
        this.createCells();
    }

    createColumnHeaders() {
        const container = document.getElementById('columnHeaders');
        for (let i = 0; i < this.cols; i++) {
            const header = document.createElement('div');
            header.className = 'column-header';
            header.textContent = String.fromCharCode(65 + i);
            header.dataset.col = i;
            container.appendChild(header);
        }
    }

    createRowHeaders() {
        const container = document.getElementById('rowHeaders');
        for (let i = 0; i < this.rows; i++) {
            const header = document.createElement('div');
            header.className = 'row-header';
            header.textContent = i + 1;
            header.dataset.row = i;
            container.appendChild(header);
        }
    }

    createCells() {
        const container = document.getElementById('cellsContainer');

        for (let row = 0; row < this.rows; row++) {
            const rowDiv = document.createElement('div');
            rowDiv.className = 'row';

            for (let col = 0; col < this.cols; col++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = row;
                cell.dataset.col = col;

                const input = document.createElement('input');
                input.type = 'text';
                input.dataset.row = row;
                input.dataset.col = col;

                cell.appendChild(input);
                rowDiv.appendChild(cell);
            }

            container.appendChild(rowDiv);
        }
    }

    bindEvents() {
        const cellsContainer = document.getElementById('cellsContainer');

        cellsContainer.addEventListener('focus', (e) => {
            if (e.target.tagName === 'INPUT') {
                this.selectCell(e.target);
            }
        }, true);

        cellsContainer.addEventListener('blur', (e) => {
            if (e.target.tagName === 'INPUT') {
                this.saveData(e.target);
                this.clearHighlights();
            }
        }, true);

        cellsContainer.addEventListener('input', (e) => {
            if (e.target.tagName === 'INPUT') {
                this.saveData(e.target);
            }
        });

        const exportBtn = document.getElementById('exportBtn');
        exportBtn.addEventListener('click', () => {
            this.exportToExcel();
        });
    }

    selectCell(input) {
        this.clearSelection();
        this.clearHighlights();

        const row = parseInt(input.dataset.row);
        const col = parseInt(input.dataset.col);

        const cell = input.parentElement;
        cell.classList.add('selected');

        this.currentCell = { row, col };
        this.highlightHeaders(row, col);
    }

    clearSelection() {
        const selected = document.querySelector('.cell.selected');
        if (selected) {
            selected.classList.remove('selected');
        }
    }

    highlightHeaders(row, col) {
        const columnHeaders = document.querySelectorAll('.column-header');
        const rowHeaders = document.querySelectorAll('.row-header');

        if (columnHeaders[col]) {
            columnHeaders[col].classList.add('highlight');
        }

        if (rowHeaders[row]) {
            rowHeaders[row].classList.add('highlight');
        }
    }

    clearHighlights() {
        const highlightedHeaders = document.querySelectorAll('.highlight');
        highlightedHeaders.forEach(header => {
            header.classList.remove('highlight');
        });
    }

    saveData(input) {
        const row = parseInt(input.dataset.row);
        const col = parseInt(input.dataset.col);
        const value = input.value;

        if (!this.data[row]) {
            this.data[row] = {};
        }

        this.data[row][col] = value;
    }

    exportToExcel() {
        const workbook = XLSX.utils.book_new();
        const worksheetData = [];

        for (let row = 0; row < this.rows; row++) {
            const rowData = [];
            for (let col = 0; col < this.cols; col++) {
                const value = this.data[row] && this.data[row][col] ? this.data[row][col] : '';
                rowData.push(value);
            }
            worksheetData.push(rowData);
        }

        const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

        const fileName = `spreadsheet_${new Date().toISOString().slice(0, 10)}.xlsx`;
        XLSX.writeFile(workbook, fileName);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new SpreadSheet();
});