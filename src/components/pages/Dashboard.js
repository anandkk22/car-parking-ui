import { useCallback, useEffect, useState } from "react";
import { getAllFloors, getParkingSlots, getFloorDetails } from '../../services/authServices'
import { FloorTabs } from './floor/FloorTabs';
import { toast } from "react-toastify";
import './Dashboard.css'
import { AddFloor } from "./floor/AddFloor";
import { ViewFloor } from "./floor/ViewFloor";
import { AddSlot } from "./floor/slots/AddSlot";
import { AllocateSlabs } from "./allocateSlabs/AllocateSlabs";
// import ChatApp from "./floor/ChatApp";
import { Report } from "./report/Report";
import { useFloor } from '../../context/FloorContext';
import { useAddSlot } from '../../context/AddSlotContext';
import { useCheckInOut } from '../../context/CheckinContext';
import { AdminPanel } from './adminPanel/AdminPanel'
export const Dashboard = () => {
    const { floorList: floors, setFloors } = useFloor();
    const [activeFloor, setActiveFloor] = useState(null);
    const { slotList: floorSlots, setSlots: setFloorSlots } = useAddSlot();
    const {
        totalAvailableSlot,
        totalOccupiedSlot,
        setSlots: setCheckInOutSlots,
    } = useCheckInOut();
    const [selectedFloor, setselectedFloor] = useState([]);
    const [parkedRefreshVersion, setParkedRefreshVersion] = useState(0);
    const [newFloor, setNewFloor] = useState(false);
    const [newSlot, setNewSlot] = useState(false);
    const [allocateNewSlab, setAllocateNewSlab] = useState(false);
    const [viewFloorDetails, setViewFloorDetails] = useState(false);
    const [viewAdminPanel, setViewAdminPanel] = useState(false);
    const [floorDetails, setFloorDetails] = useState([]);
    const [checkoutSlot, setcheckoutSlot] = useState(false);
    const [searchVehicle, setSearchSearchVehicle] = useState('');
    const [isCheckout, setIsCheckout] = useState(false);
    const reserved = floorSlots.filter((slot) => slot.status === 'reserved');

    const addFloor = () => setNewFloor(true);
    const addSlot = () => setNewSlot(true);
    const addAllocateSlab = () => setAllocateNewSlab(true);
    const onCheckoutSlot = () => setcheckoutSlot(true);
    const showAdminPanel = () => setViewAdminPanel(true);
    const totalAvailableWidth = floorSlots.length > 0 ? (totalAvailableSlot / floorSlots.length) * 100 : 0;
    const totalOccupiedWidth = floorSlots.length > 0 ? (totalOccupiedSlot / floorSlots.length) * 100 : 0;

    const refreshParkingSlots = useCallback(async () => {
        const data = await getParkingSlots();
        if (!Array.isArray(data)) {
            throw new Error("Invalid parking slots response");
        }
        setFloorSlots(data);
        setCheckInOutSlots(data);
    }, [setFloorSlots, setCheckInOutSlots]);

    const handleParkingDataChanged = useCallback(async () => {
        await refreshParkingSlots();
        setParkedRefreshVersion((version) => version + 1);
    }, [refreshParkingSlots]);

    const handleAddSlotModalChange = (isOpen) => {
        setNewSlot(isOpen);
        if (!isOpen) {
            handleParkingDataChanged().catch((error) => toast.error(error.message));
        }
    };

    const searchByVehicleNumber = (e) => {
        const inputValue = e.target.value.toLowerCase();
        setSearchSearchVehicle(inputValue);
        const filteredSlots = floorSlots.filter((slot) => slot.status === 'occupied');
        setselectedFloor(filteredSlots);
    }

    const showOnlyCheckoutSlots = () => {
        // const filteredSlots = floorSlots.filter((slot) => slot.status === 'occupied');
        // setselectedFloor(filteredSlots);
        setIsCheckout(true);
        setcheckoutSlot(true);
    }

    const onViewFloorDetails = () => {
        setViewFloorDetails(true);
    }


    useEffect(() => {
        async function fetchFloorDetails() {
            try {
                const data = await getAllFloors();
                if (!Array.isArray(data)) {
                    throw new Error("Invalid floors response");
                }

                const validFloors = data.filter(
                    (floor) => floor !== null && typeof floor === "object"
                );
                setFloors(validFloors);
                setActiveFloor(validFloors[0]?.floorId ?? null);
            } catch (error) {
                toast.error(error.message)
            }
        }
        fetchFloorDetails();
    }, [setFloors])

    useEffect(() => {
        async function fetchParkingSlots() {
            try {
                await refreshParkingSlots();
            } catch (error) {
                toast.error(error.message);
            }
        }
        fetchParkingSlots()
    }, [refreshParkingSlots])

    useEffect(() => {
        if (!floors) {
            return;
        }
        const viewFloors = floors.map((item) => Number(item.floorId));
        async function getFloorDetail() {
            const getFloors = [];
            for (const floor of viewFloors) {
                try {
                    const floorDetails = await getFloorDetails(floor);
                    getFloors.push(floorDetails);
                } catch (error) {
                    toast.error(error.message);
                }
            }
            const floorFlat = getFloors.flat();
            const floorIds = floors.map(floor => floor.floorId)
            const detailsFloor = [];
            for (const id of floorIds) {
                detailsFloor.push({
                    'Total Slots': floorFlat.filter(ele => ele.floorId == id).length,
                    'Available': floorFlat.filter(ele => ele.floorId == id && ele.status === 'available').length,
                    'Occupied': floorFlat.filter(ele => ele.floorId == id && ele.status === 'occupied').length,
                    'Reserved': floorFlat.filter(ele => ele.floorId == id && ele.status === 'reserved').length,
                })
            }         

            setFloorDetails(detailsFloor)
        } getFloorDetail()
    }, [floors, parkedRefreshVersion])

    useEffect(() => {
        if (activeFloor === null) {
            setselectedFloor([]);
            return;
        }
        setselectedFloor(
            floorSlots?.filter((slot) => String(slot.floorId) === String(activeFloor))
        );
    }, [activeFloor, floorSlots]);

    return (
        <main className="my-10">
            <section className="my-4">
                <div className="my-10 flex justify-between">
                    <div className="container mt-3 ps-0">
                        <div className="row">
                            <div className="d-flex col-sm-7 p-3">
                                <div class="card w-100">
                                    <div class="card-body">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <div className="fs-5  card-title fw-bold text-align-left">Floor Overview</div>
                                            <input type="text" onChange={searchByVehicleNumber} value={searchVehicle} className="w-180 form-control" placeholder="Search by Vehicle Number" />
                                        </div>
                                        <div className='col-sm-12'>
                                            <section className='d-flex'>
                                                <FloorTabs
                                                    floors={floors}
                                                    selectedFloor={selectedFloor}
                                                    activeFloor={activeFloor}
                                                    searchVehicle={searchVehicle}
                                                    setActiveFloor={setActiveFloor}
                                                    parkedRefreshVersion={parkedRefreshVersion}
                                                />
                                            </section>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-5">
                                <div className="row">
                                    <div className="col-sm-6 p-3">
                                        <div className="card h-100">
                                            <div className="card-body">
                                                <div className="fs-5 card-title fw-bold">Total Floors</div>
                                                <div className='d-flex align-items-center justify-content-between'>
                                                    <div className="fs-4">{floors.length || 0}</div>
                                                    <i className="bi bi-grid-3x3-gap fs-2 text-warning"></i>
                                                </div>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <button className="small btn btn-link ps-0 fs-13" onClick={addFloor}>
                                                        <i className="bi bi-plus-square me-1 text-primary"></i><span className="text-primary">Add Floor</span>
                                                    </button>
                                                    <button className="small btn btn-link pe-0 fs-13" onClick={onViewFloorDetails}>
                                                        <i className="bi bi-binoculars me-1 text-primary"></i><span className="text-primary">View</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6 p-3">
                                        <div className="card h-100">
                                            <div className="card-body">
                                                <div className="fs-5 card-title fw-bold">Total Slots</div>
                                                <div className='d-flex align-items-center justify-content-between'>
                                                    <div className="fs-4">{floorSlots.length || 0}</div>
                                                    <i className="bi bi-columns-gap fs-2 text-danger"></i>
                                                </div>
                                                <button className="small btn btn-link ps-0 fs-13" onClick={addSlot}>
                                                    <i className="bi bi-plus-square me-1 text-primary"></i><span className="text-primary">Add Slot</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    </div>
                                    <div className="row">
                                    <div className="col-sm-6 p-3">
                                        <div className="card h-100">
                                            <div className="card-body">
                                                <div className="fs-5 card-title fw-bold">Parking Activity </div>
                                                <div class="progress-stacked" style={{ height: '30px' }}>
                                                    <div class="progress" role="progressbar" aria-label="Segment one" style={{ height: '30px', width: totalAvailableWidth + '%' }} aria-valuenow={totalAvailableSlot} aria-valuemin="0" aria-valuemax={floorSlots.length - reserved.length}>
                                                        <div class="progress-bar">{totalAvailableSlot || 0}</div>
                                                    </div>
                                                    <div class="progress" role="progressbar" style={{height: '30px', width: totalOccupiedWidth + '%' }} aria-valuenow={totalOccupiedSlot} aria-valuemin="0" aria-valuemax={totalOccupiedSlot - reserved.length}>
                                                        <div class="progress-bar bg-danger">{totalOccupiedSlot || 0}</div>
                                                    </div>
                                                </div>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <button className="small btn btn-link mt-3 ps-0 fs-13" onClick={addAllocateSlab} disabled={totalAvailableSlot === 0}>
                                                    <i className="bi bi-plus-square me-1 text-primary"></i><span className="text-primary">CheckIn</span>
                                                    </button>
                                                    <button className="small btn btn-link mt-3 ps-0 pe-0 fs-13" onClick={showOnlyCheckoutSlots}>
                                                        <i className="bi bi-dash-square me-1 text-primary"></i><span className="text-primary">Checkout</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6 p-3">
                                        <div className="card h-100">
                                            <div className="card-body">
                                                <div className="fs-5 card-title fw-bold">Admin Panel</div>
                                                <div className='align-items-center justify-content-between'>
                                                    <div className="progress" style={{ height: '30px' }}>
                                                        {/* <div className="progress-bar bg-danger" role="progressbar" style={{ width: totalOccupiedWidth + '%' }} aria-valuenow={totalOccupiedSlot} aria-valuemin="0" aria-valuemax={totalOccupiedSlot - reserved.length}>{totalOccupiedSlot || 0}</div> */}
                                                    </div>
                                                </div>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <button className="small btn btn-link mt-3 ps-0 pe-0 fs-13" onClick={showAdminPanel}>
                                                        <i className="bi bi-person-square me-1 text-primary"></i><span className="text-primary">Admin Panel</span>
                                                    </button>
                                                     <button className="small btn btn-link mt-3 ps-0 fs-13" onClick={onCheckoutSlot}>
                                                        <i className="bi bi-calendar-date me-1 text-primary"></i><span className="text-primary">Report</span>
                                                    </button>
                                                   
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>                            
                        </div>
                    </div>
                </div>
            </section>
            {/* <ChatApp /> */}
            <AddFloor newFloor={newFloor} setNewFloor={setNewFloor} />
            <AddSlot newSlot={newSlot} setNewSlot={handleAddSlotModalChange} floors={floors} setFloorSlots={setFloorSlots} />
            <AllocateSlabs
                allocateNewSlab={allocateNewSlab}
                setAllocateNewSlab={setAllocateNewSlab}
                onSlotAllocated={handleParkingDataChanged}
            />
            <Report
                setcheckoutSlot={setcheckoutSlot}
                checkoutSlot={checkoutSlot}
                onCheckoutCompleted={handleParkingDataChanged}
                setIsCheckout={setIsCheckout}
                isCheckout={isCheckout}
            />
            <ViewFloor viewFloorDetails = {viewFloorDetails}  setViewFloorDetails ={setViewFloorDetails} floors={floors} floorDetails={floorDetails}/>
            <AdminPanel viewAdminPanel = {viewAdminPanel} setViewAdminPanel = {setViewAdminPanel} />
        </main>
    );
}
