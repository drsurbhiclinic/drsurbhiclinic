import Constants from '../Constants';
import Calendar from './Calendar';
import TimeSlotSelector from './TimeSlotSelector';
import { useState } from 'react';
import MetaDecorator from './MetaDecorator';

function Appointment() {

    const[selectedClinicLocation, setSelectedClinicLocation] = useState('Palam');
    const[selectedTimeSlot, setSelectedTimeSlot] = useState('');
    const now = new Date()
    const[selectedDate, setSelectedDate] = useState(new Date(now.setHours(0,0,0,0)));
    const[patientName, setPatientName] = useState("");
    const[patientNameError, setPatientNameError] = useState("")
    const[timeSlotError, setTimeSlotError] = useState("")
    const[problemDescription, setProblemDescription] = useState("");

    const ONLINE_CONSULTATION = 'Online Consultation';

    const formatTime = (hour, minute) => {
        const period = hour < 12 ? 'AM' : 'PM';
        let hour12 = hour % 12;
        if (hour12 === 0) hour12 = 12;
        return `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${period}`;
    }

    const generateHalfHourSlots = (startHour, endHour) => {
        const slots = [];
        for (let h = startHour; h < endHour; h++) {
            for (let m = 0; m < 60; m += 30) {
                let endH = h, endM = m + 30;
                if (endM === 60) { endM = 0; endH += 1; }
                slots.push(`${formatTime(h, m)} - ${formatTime(endH, endM)}`);
            }
        }
        return slots;
    }

    const clinicTimeSlots = {
        'Palam': [
            "11:00 AM - 12:00 PM",
            "12:00 PM - 01:00 PM",
            "01:00 PM - 02:00 PM",
            "02:00 PM - 03:00 PM",
            "05:00 PM - 06:00 PM",
            "06:00 PM - 07:00 PM",
            "07:00 PM - 08:00 PM",
        ],
        'Dwarka sector-21': ["9:00 a.m. to 10:00 a.m."],
        [ONLINE_CONSULTATION]: generateHalfHourSlots(10, 22)
    }

    const clearErrors = () => {
        setPatientNameError("")
        setTimeSlotError("")
    }

    const handleClinicChange = (clinicLocation) => {
        setSelectedClinicLocation(clinicLocation)
        setSelectedTimeSlot("")
        clearErrors()
        if (clinicLocation !== ONLINE_CONSULTATION && selectedDate.getDay() === 0) {
            const nextDay = new Date(selectedDate)
            nextDay.setDate(nextDay.getDate() + 1)
            setSelectedDate(nextDay)
        }
    }

    const handleNameChange = (e) => {
        setPatientName(e.target.value);
        if(e.target.value !== "") {
            setPatientNameError("")
        } else {
            setPatientNameError("Patient Name is required")
        }
    }

    const makeAppointment = (e) => {
        e.preventDefault()
        let newErrors = {'patientName': patientNameError, 'timeSlot': timeSlotError}
        if(selectedTimeSlot === undefined || selectedTimeSlot.trim() === "") {
            newErrors.timeSlot = "Please select a time slot for the appointment"
        }
        if(patientName === undefined || patientName.trim() === "") {
            newErrors.patientName = "Patient Name is required" 
        }
        if(newErrors.patientName === "" && newErrors.timeSlot === "") {
            const titleLine = selectedClinicLocation === ONLINE_CONSULTATION
                ? '*New Online Consultation Request*'
                : '*New Appointment Request*'
            const appointmentLine = selectedClinicLocation === ONLINE_CONSULTATION
                ? `My name is ${patientName} and I would like to book an online consultation for the time slot ${selectedTimeSlot} on ${selectedDate.toDateString()}.`
                : `My name is ${patientName} and I would like to make an appointment at your clinic in ${selectedClinicLocation} for the time slot ${selectedTimeSlot} on ${selectedDate.toDateString()}.`
            const problemLine = problemDescription.trim() !== "" ? `%0AMy problem: ${problemDescription.trim()}.` : ''
            var message = `${titleLine}%0A%0AHi Dr Surbhi,%0A%0A${appointmentLine}${problemLine}%0APlease confirm your availability for this time slot.%0A%0AThanks`
            window.open(`https://wa.me/${Constants.PHONE}?text=${message}`, '_blank')
        } else {
            setPatientNameError(newErrors.patientName)
            setTimeSlotError(newErrors.timeSlot)
        }
    }
    
    return (
        <main id="main">
            <MetaDecorator title="Book an Appointment | Dr. Surbhi Rustagi" description="Book an appointment with Dr Surbhi at the Palam Clinic Mon - Sat 11:00 a.m to 3 p.m and 5:00 p.m. to 9:00 p.m., at Dwarka Clinic Mon - Sat 9:00 a.m. to 10 a.m., or book a 30-minute online consultation any day from 10 a.m. to 10 p.m." path="/appointment"/>
            {/* ======= Breadcrumbs ======= */}
            <section id="breadcrumbs" className="breadcrumbs">
                <div className="breadcrumb-hero">
                    <div className="container">
                        <div className="breadcrumb-hero">
                        <h1>Make an Appointment or Book an Online Consultation through WhatsApp</h1><br/>
                        <div className="row">
                            <div className="col-md-6">
                                <p><b>321, Naval Technical Officers' CGHS Ltd, Dwarka sector 21, Delhi - 11007</b></p>
                                <p><i>Monday to Saturday</i></p>
                                <p>9:00 a.m. to 10:00 a.m. </p>
                            </div>
                            <div className='col-md-6'>
                                <p><b> D-116 Raj Nagar-2, Palam Colony, Delhi 110077 </b></p>
                                <p><i>Monday to Saturday</i></p>
                                <p>12:00 a.m. to 3:00 p.m. AND 6:00 p.m. to 9:00 p.m.</p>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
                <div className="container">
                    <ol>
                        <li><a href="/home">Home</a></li>
                        <li>Appointment</li>
                    </ol>
                </div>
            </section>
            {/* End Breadcrumbs */}

            <section>
                <form className="php-email-form container" onSubmit={makeAppointment}>
                    <div className='container portfolio mb-4'>
                        <div className="row">
                            <div className="col-lg-12 d-flex justify-content-center aos-init aos-animate" data-aos="fade-up">
                                <ul id="portfolio-flters">
                                    {Object.keys(clinicTimeSlots).map((clinicLocation) => {
                                        return <li key={clinicLocation} className={clinicLocation === selectedClinicLocation? "filter-active": ""} onClick={ () => handleClinicChange(clinicLocation)}>{clinicLocation === ONLINE_CONSULTATION ? clinicLocation : `${clinicLocation} clinic`}</li>
                                    })}
                                </ul>
                            </div>
                        </div>
                        <div className="form-group mt-2 mb-2">
                            <input type="text" className="form-control" name="patientName" id="patientName" placeholder="Patient's Name" onChange={handleNameChange} value={patientName}/>
                            {patientNameError && <span style={{ color: 'red' }}>{patientNameError}</span>}
                        </div>
                        <div className="form-group mt-2 mb-2">
                            <textarea className="form-control" name="problemDescription" id="problemDescription" rows="3" placeholder="Briefly describe your problem (optional)" onChange={(e) => setProblemDescription(e.target.value)} value={problemDescription}></textarea>
                        </div>
                        <div className="row">
                            <div className="row col-md-6 mb-4 justify-content-center">
                                <p style={{'textAlign':'center'}}><b>Select Date</b></p>
                                <Calendar setSelectedDate={setSelectedDate} selectedDate={selectedDate} allowSunday={selectedClinicLocation === ONLINE_CONSULTATION}/>
                            </div>
                            <div className="row col-md-6 mb-4 justify-content-center">
                                <p style={{'textAlign':'center'}}><b>Select Time</b></p>
                                <TimeSlotSelector timeSlots={clinicTimeSlots[selectedClinicLocation]} selectedTimeSlot={selectedTimeSlot} setSelectedTimeSlot={setSelectedTimeSlot}/>
                                {timeSlotError && <span style={{ color: 'red' }}>{timeSlotError}</span>}
                            </div>
                        </div>
                    </div>
                    <div className="text-center"><button type="submit">{selectedClinicLocation === ONLINE_CONSULTATION ? 'Book online consultation' : 'Make appointment'}</button></div>
                </form>
            </section>
        </main>
    )
}

export default Appointment;