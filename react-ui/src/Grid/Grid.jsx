import React, { useEffect, useState } from "react";
import { AllCommunityModule } from "ag-grid-community";
import { AgGridProvider, AgGridReact } from "ag-grid-react";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
// import "ag-grid-community/styles/ag-grid.css";
// import "ag-grid-community/styles/ag-theme-alpine.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ModuleRegistry } from 'ag-grid-community';
import { ClientSideRowModelModule } from 'ag-grid-community';
import { SetFilterModule } from 'ag-grid-enterprise';
import Button from '@mui/material/Button';
import { themeQuartz } from 'ag-grid-community';
import dayjs from 'dayjs';
import config from "../config";

ModuleRegistry.registerModules([
    ClientSideRowModelModule,
    SetFilterModule
]);

// Create new GridExample component
const Grid = () => {
    // Row Data: The data to be displayed.
    const [rowData, setRowData] = useState([
    ]);

    const [value, setValue] = React.useState(dayjs(new Date()));

    useEffect(() => {
        getData();
    }, []);

    const getData = async () => {
        const data = await fetch(config.API_BASE_URL + '/medicine', {
            method: 'GET', // or 'POST', 'PUT', etc.
        });
        const jsonData = await data.json();
        setRowData(jsonData);
    }


    // Column Definitions: Defines & controls grid columns.
    const [colDefs, setColDefs] = useState([
        { field: "name", headerName: "Full Name of the medicine", filter: "agTextColumnFilter", cellStyle: { textAlign: 'left' } },
        { field: "note", headerName: "Notes", filter: "agTextColumnFilter", cellStyle: { textAlign: 'left' } },
        {
            field: "expiryDate", headerName: "Expiry Date", filter: "agDateColumnFilter", cellStyle: { textAlign: 'left' }, cellClassRules: {
                // Apply the class if the date is less than 30 days from now
                'date-less-than-30': (params) => {
                    if (!params.value) return false;

                    const today = new Date();
                    const cellDate = new Date(params.value);
                    const diffTime = cellDate - today;
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                    // Returns true if date is in the past or within next 30 days
                    return diffDays < 30;
                }
            }
        },
        {
            field: "quantity", headerName: "Quantity", filter: "agNumberColumnFilter", cellStyle: { textAlign: 'left' }, cellClassRules: {
                // Apply the class if the date is less than 30 days from now
                'quantity-less-than-10': (params) => {
                    if (!params.value) return false;

                    // Returns true if quantity is less than 10
                    return params.value < 10;
                }
            }
        },
        { field: "price", headerName: "Price", filter: "agNumberColumnFilter", cellStyle: { textAlign: 'left' } },
        { field: "brand", headerName: "Brand", filter: "agTextColumnFilter", cellStyle: { textAlign: 'left' } },
    ]);
    // const [value, setValue] = React.useState<Dayjs | null>(null);  
    const [name, setName] = useState('');
    const [note, setNote] = useState('');
    const [expiryDate, setExpiryDate] = useState(dayjs());
    const [expiryDateString, setExpiryDateString] = useState(new Date(expiryDate.$d).toLocaleDateString('en-GB'));
    const [quantity, setQuantity] = useState('');
    const [Price, setPrice] = useState(0);
    const [Brand, setBrand] = useState('');

    const defaultColDef = {
        flex: 1,
    };

    const onGridRowClicked = (event) => {
        setName(event.data.name);
        setNote(event.data.note);
        setExpiryDate(dayjs(event.data.expiryDate));
        setQuantity(event.data.quantity);
        setPrice(event.data.price);
        setBrand(event.data.brand);
        console.log("Row clicked: ", event.data);
    }

    const onNameChange = (event) => {
        setName(event.target.value);
    }
    const onNoteChange = (event) => {
        setNote(event.target.value);
    }
    const onExpiryDateChange = (newValue) => {
        debugger;
        setExpiryDate(newValue);
        setExpiryDateString(new Date(newValue.$d).toLocaleDateString('en-US'));
    }
    const onQuantityChange = (event) => {
        setQuantity(event.target.value);
    }
    const onPriceChange = (event) => {
        setPrice(event.target.value);
    }
    const onBrandChange = (event) => {
        setBrand(event.target.value);
    }


    const onSaveClick = () => {
        fetch(config.API_BASE_URL + '/medicine', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                note: note,
                expiryDate: new Date(expiryDateString),
                quantity: quantity,
                price: Price,
                brand: Brand
            })

        })
            .then(response => response.json())
            .then(data => {
                setRowData(data);
            });
        onClearClick();
    }
    const onClearClick = () => {
        setName('');
        setNote('');
        setExpiryDate(dayjs());
        setQuantity('');
        setPrice(0);
        setBrand('');
    }

    // Container: Defines the grid's theme & dimensions.
    return (
        <div>
            <div className="row mt-5">
                <div className="col-md-4">
                    <TextField id="outlined-basic" label="Full Name of the medicine" variant="outlined" value={name} onChange={onNameChange} />
                </div>
                <div className="col-md-4">
                    <TextField id="outlined-basic" label="Notes" variant="outlined" value={note} onChange={onNoteChange} />
                </div>
                <div className="col-md-4 ml-5">
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={['DatePicker']}>
                            <DatePicker label="Expiry Date" value={expiryDate} onChange={onExpiryDateChange} />
                        </DemoContainer>
                    </LocalizationProvider>
                </div>
            </div>
            <div className="row mt-5">
                <div className="col-md-4">
                    <TextField id="outlined-basic" label="Quantity" variant="outlined" value={quantity} onChange={onQuantityChange} />
                </div>
                <div className="col-md-4">
                    <TextField id="outlined-basic" label="Price" variant="outlined" value={Price} onChange={onPriceChange} />
                </div>
                <div className="col-md-4">
                    <TextField id="outlined-basic" label="Brand" variant="outlined" value={Brand} onChange={onBrandChange} />
                </div>
            </div>
            <div className="row mt-5">
                <div className="col-md-8"></div>
                <div className="col-md-4">
                    <Button variant="contained" className="m-1" onClick={onSaveClick}>Save</Button>
                    <Button variant="contained" className="m-1" onClick={onClearClick}>Clear</Button>
                </div>
            </div>
            <AgGridProvider modules={[AllCommunityModule]}>
                <div className="ag-theme-alpine mt-5" style={{ width: "100%", minHeight: "400px", height: "600px" }}>
                    <AgGridReact
                        theme={themeQuartz}
                        rowData={rowData}
                        columnDefs={colDefs}
                        defaultColDef={defaultColDef}
                        animateRows={true}
                        rowSelection="single"
                        width="800px"
                        height="600px"
                        onRowClicked={onGridRowClicked}
                    />
                </div>
            </AgGridProvider>
        </div>
    );
};

export default Grid;