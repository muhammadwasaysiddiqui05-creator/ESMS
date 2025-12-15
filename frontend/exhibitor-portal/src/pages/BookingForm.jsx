// // import React, { useState } from 'react';
// // import Navbar from './Navbar';
// // import Footer from './Footer';

// // export default function BookingForm() {
// //   const [form, setForm] = useState({
// //     eventName: '',
// //     eventType: 'exhibition',
// //     description: '',
// //     expectedAudience: '',
// //     preferredDate: '',
// //     alternateDate: '',
// //     startTime: '',
// //     endTime: '',
// //     venueType: 'indoor',
// //     venueAddress: '',
// //     venueRequired: false,
// //     boothCount: 0,
// //     boothSize: '3x3',
// //     electricityRequired: false,
// //     tables: 0,
// //     chairs: 0,
// //     budgetRange: 'standard',
// //     paymentPreference: 'online',
// //     logoPlacement: false,
// //     digitalPromotion: false,
// //     organizerName: '',
// //     organization: '',
// //     email: '',
// //     phone: '',
// //     additionalRequests: ''
// //   });

// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState(null);

// //   const theme = {
// //     primary: '#4A2E80',
// //     accent: '#F8B324',
// //     white: '#FFFFFF',
// //     lightGray: '#F5F5F5'
// //   };

// //   const handleChange = e => {
// //     const { name, value, type, checked } = e.target;
// //     setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
// //   };

// //   const handleSubmit = async e => {
// //     e.preventDefault();
// //     setMessage(null);

// //     if (!form.eventName || !form.preferredDate || !form.organizerName || !form.email) {
// //       setMessage({ type: 'error', text: 'Please fill all required fields!' });
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       const res = await fetch('http://localhost:3000/api/bookings', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(form),
// //       });
// //       const data = await res.json();
// //       if (!res.ok) throw new Error(data.message || 'Server error');

// //       setMessage({ type: 'success', text: 'Booking request submitted successfully!' });
// //       setForm({
// //         eventName: '', eventType: 'exhibition', description: '', expectedAudience: '', preferredDate: '',
// //         alternateDate: '', startTime: '', endTime: '', venueType: 'indoor', venueAddress: '', venueRequired: false,
// //         boothCount: 0, boothSize: '3x3', electricityRequired: false, tables: 0, chairs: 0,
// //         budgetRange: 'standard', paymentPreference: 'online', logoPlacement: false, digitalPromotion: false,
// //         organizerName: '', organization: '', email: '', phone: '', additionalRequests: ''
// //       });
// //     } catch (err) {
// //       setMessage({ type: 'error', text: err.message });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <><Navbar/>
// //     <div className="container my-5">
// //       <h2 className="mb-4" style={{ color: theme.primary }}>Organizer Booking Request</h2>

// //       {message && (
// //         <div className={`alert ${message.type === 'error' ? 'alert-danger' : 'alert-success'}`} role="alert">
// //           {message.text}
// //         </div>
// //       )}

// //       <form onSubmit={handleSubmit} className="p-4 rounded shadow-sm" style={{ backgroundColor: theme.lightGray }}>
// //         {/* Event Information */}
// //         <fieldset className="mb-4 border p-3 rounded">
// //           <legend className="fw-bold">Event Information</legend>
// //           <div className="mb-3">
// //             <label className="form-label">Event Name*</label>
// //             <input className="form-control" name="eventName" value={form.eventName} onChange={handleChange} required />
// //           </div>
// //           <div className="mb-3">
// //             <label className="form-label">Event Type</label>
// //             <select className="form-select" name="eventType" value={form.eventType} onChange={handleChange}>
// //               <option value="exhibition">Exhibition/Expo</option>
// //               <option value="trade">Trade Expo</option>
// //               <option value="conference">Conference</option>
// //               <option value="workshop">Workshop</option>
// //               <option value="seminar">Seminar</option>
// //               <option value="product_launch">Product Launch</option>
// //               <option value="career_fair">Career/Job Fair</option>
// //             </select>
// //           </div>
// //           <div className="mb-3">
// //             <label className="form-label">Description</label>
// //             <textarea className="form-control" rows={3} name="description" value={form.description} onChange={handleChange}></textarea>
// //           </div>
// //           <div className="mb-3">
// //             <label className="form-label">Expected Audience Size</label>
// //             <input className="form-control" name="expectedAudience" value={form.expectedAudience} onChange={handleChange} placeholder="e.g. 200-500"/>
// //           </div>
// //         </fieldset>

// //         {/* Date & Time */}
// //         <fieldset className="mb-4 border p-3 rounded">
// //           <legend className="fw-bold">Date & Time</legend>
// //           <div className="row g-3">
// //             <div className="col-md-6">
// //               <label className="form-label">Preferred Date*</label>
// //               <input type="date" className="form-control" name="preferredDate" value={form.preferredDate} onChange={handleChange} required/>
// //             </div>
// //             <div className="col-md-6">
// //               <label className="form-label">Alternate Date</label>
// //               <input type="date" className="form-control" name="alternateDate" value={form.alternateDate} onChange={handleChange}/>
// //             </div>
// //           </div>
// //           <div className="row g-3 mt-2">
// //             <div className="col-md-6">
// //               <label className="form-label">Start Time</label>
// //               <input type="time" className="form-control" name="startTime" value={form.startTime} onChange={handleChange}/>
// //             </div>
// //             <div className="col-md-6">
// //               <label className="form-label">End Time</label>
// //               <input type="time" className="form-control" name="endTime" value={form.endTime} onChange={handleChange}/>
// //             </div>
// //           </div>
// //         </fieldset>

// //         {/* Venue & Booths */}
// //         <fieldset className="mb-4 border p-3 rounded">
// //           <legend className="fw-bold">Venue & Booths</legend>
// //           <div className="mb-3">
// //             <label className="form-label">Venue Type</label>
// //             <select className="form-select" name="venueType" value={form.venueType} onChange={handleChange}>
// //               <option value="indoor">Indoor</option>
// //               <option value="outdoor">Outdoor</option>
// //               <option value="hall">Hall</option>
// //               <option value="convention_center">Convention Center</option>
// //             </select>
// //           </div>
// //           <div className="mb-3">
// //             <label className="form-label">Venue Address</label>
// //             <input className="form-control" name="venueAddress" value={form.venueAddress} onChange={handleChange}/>
// //           </div>
// //           <div className="form-check mb-2">
// //             <input className="form-check-input" type="checkbox" name="venueRequired" checked={form.venueRequired} onChange={handleChange}/>
// //             <label className="form-check-label">Organizer should provide venue</label>
// //           </div>
// //           <div className="row g-3">
// //             <div className="col-md-3">
// //               <label className="form-label">Booth Count</label>
// //               <input type="number" className="form-control" min={0} name="boothCount" value={form.boothCount} onChange={handleChange}/>
// //             </div>
// //             <div className="col-md-3">
// //               <label className="form-label">Booth Size</label>
// //               <select className="form-select" name="boothSize" value={form.boothSize} onChange={handleChange}>
// //                 <option value="3x3">3x3</option>
// //                 <option value="3x6">3x6</option>
// //                 <option value="6x6">6x6</option>
// //               </select>
// //             </div>
// //             <div className="col-md-3 d-flex align-items-center">
// //               <div className="form-check mt-4">
// //                 <input className="form-check-input" type="checkbox" name="electricityRequired" checked={form.electricityRequired} onChange={handleChange}/>
// //                 <label className="form-check-label">Electricity</label>
// //               </div>
// //             </div>
// //             <div className="col-md-3">
// //               <label className="form-label">Tables</label>
// //               <input type="number" className="form-control" min={0} name="tables" value={form.tables} onChange={handleChange}/>
// //               <label className="form-label mt-2">Chairs</label>
// //               <input type="number" className="form-control" min={0} name="chairs" value={form.chairs} onChange={handleChange}/>
// //             </div>
// //           </div>
// //         </fieldset>

// //         {/* Budget & Marketing */}
// //         <fieldset className="mb-4 border p-3 rounded">
// //           <legend className="fw-bold">Budget & Marketing</legend>
// //           <div className="row g-3">
// //             <div className="col-md-4">
// //               <label className="form-label">Budget Range</label>
// //               <select className="form-select" name="budgetRange" value={form.budgetRange} onChange={handleChange}>
// //                 <option value="low">Low</option>
// //                 <option value="standard">Standard</option>
// //                 <option value="premium">Premium</option>
// //               </select>
// //             </div>
// //             <div className="col-md-4">
// //               <label className="form-label">Payment Preference</label>
// //               <select className="form-select" name="paymentPreference" value={form.paymentPreference} onChange={handleChange}>
// //                 <option value="online">Online</option>
// //                 <option value="on_site">On-site</option>
// //               </select>
// //             </div>
// //             <div className="col-md-4 d-flex flex-column justify-content-center">
// //               <div className="form-check">
// //                 <input className="form-check-input" type="checkbox" name="logoPlacement" checked={form.logoPlacement} onChange={handleChange}/>
// //                 <label className="form-check-label">Logo Placement</label>
// //               </div>
// //               <div className="form-check">
// //                 <input className="form-check-input" type="checkbox" name="digitalPromotion" checked={form.digitalPromotion} onChange={handleChange}/>
// //                 <label className="form-check-label">Digital Promotion</label>
// //               </div>
// //             </div>
// //           </div>
// //         </fieldset>

// //         {/* Organizer Contact */}
// //         <fieldset className="mb-4 border p-3 rounded">
// //           <legend className="fw-bold">Organizer Contact</legend>
// //           <div className="mb-3">
// //             <label className="form-label">Full Name*</label>
// //             <input className="form-control" name="organizerName" value={form.organizerName} onChange={handleChange} required/>
// //           </div>
// //           <div className="mb-3">
// //             <label className="form-label">Organization</label>
// //             <input className="form-control" name="organization" value={form.organization} onChange={handleChange}/>
// //           </div>
// //           <div className="mb-3">
// //             <label className="form-label">Email*</label>
// //             <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required/>
// //           </div>
// //           <div className="mb-3">
// //             <label className="form-label">Phone</label>
// //             <input className="form-control" name="phone" value={form.phone} onChange={handleChange}/>
// //           </div>
// //           <div className="mb-3">
// //             <label className="form-label">Additional Requests</label>
// //             <textarea className="form-control" rows={3} name="additionalRequests" value={form.additionalRequests} onChange={handleChange}></textarea>
// //           </div>
// //         </fieldset>

// //         {/* Buttons */}
// //         <div className="d-flex gap-2">
// //           <button type="submit" className="btn" style={{ backgroundColor: theme.primary, color: theme.white }} disabled={loading}>
// //             {loading ? 'Submitting...' : 'Submit'}
// //           </button>
// //           <button type="button" className="btn" style={{ backgroundColor: theme.accent, color: theme.white }} onClick={() => setForm({
// //             eventName: '', eventType: 'exhibition', description: '', expectedAudience: '', preferredDate: '',
// //             alternateDate: '', startTime: '', endTime: '', venueType: 'indoor', venueAddress: '', venueRequired: false,
// //             boothCount: 0, boothSize: '3x3', electricityRequired: false, tables: 0, chairs: 0,
// //             budgetRange: 'standard', paymentPreference: 'online', logoPlacement: false, digitalPromotion: false,
// //             organizerName: '', organization: '', email: '', phone: '', additionalRequests: ''
// //           })}>
// //             Reset
// //           </button>
// //         </div>
// //       </form>
// //     </div>
// //     <Footer/>
// //     </>
// //   );
// // }











// import React, { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// // import Navbar from './Navbar';
// // import Footer from './Footer';
// import axios from 'axios';
// import Sidebar from './../component/Sidebar';
// import Navbar from './../component/Navbar';

// export default function BookingForm() {
//   const navigate = useNavigate();
//   const { boothId } = useParams(); // Booth ID from BoothList
//   const [form, setForm] = useState({
//     eventName: '',
//     eventType: 'exhibition',
//     description: '',
//     expectedAudience: '',
//     preferredDate: '',
//     alternateDate: '',
//     startTime: '',
//     endTime: '',
//     venueType: 'indoor',
//     venueAddress: '',
//     venueRequired: false,
//     boothCount: 0,
//     boothSize: '3x3',
//     electricityRequired: false,
//     tables: 0,
//     chairs: 0,
//     budgetRange: 'standard',
//     paymentPreference: 'online',
//     logoPlacement: false,
//     digitalPromotion: false,
//     organizerName: '',
//     organization: '',
//     email: '',
//     phone: '',
//     additionalRequests: '',
//     // Booth Integration
//     boothId: boothId || '',
//     boothName: '',
//     boothLocation: ''
//   });

//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState(null);

//   const theme = {
//     primary: '#4A2E80',
//     accent: '#F8B324',
//     white: '#FFFFFF',
//     lightGray: '#F5F5F5'
//   };

//   // Prefill logged-in user info
//   useEffect(() => {
//     const userName = localStorage.getItem('userName') || '';
//     const userEmail = localStorage.getItem('userEmail') || '';
//     setForm(prev => ({ ...prev, organizerName: userName, email: userEmail }));
//   }, []);

//   const handleChange = e => {
//     const { name, value, type, checked } = e.target;
//     setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();
//     setMessage(null);

//     if (!form.eventName || !form.preferredDate || !form.organizerName || !form.email) {
//       setMessage({ type: 'error', text: 'Please fill all required fields!' });
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await axios.post('http://localhost:3000/api/bookings', form);
//       setMessage({ type: 'success', text: 'Booking request submitted successfully!' });
//       setForm(prev => ({
//         ...prev,
//         eventName: '',
//         eventType: 'exhibition',
//         description: '',
//         expectedAudience: '',
//         preferredDate: '',
//         alternateDate: '',
//         startTime: '',
//         endTime: '',
//         venueType: 'indoor',
//         venueAddress: '',
//         venueRequired: false,
//         boothCount: 0,
//         boothSize: '3x3',
//         electricityRequired: false,
//         tables: 0,
//         chairs: 0,
//         budgetRange: 'standard',
//         paymentPreference: 'online',
//         logoPlacement: false,
//         digitalPromotion: false,
//         additionalRequests: ''
//       }));
//     } catch (err) {
//       setMessage({ type: 'error', text: err.response?.data?.message || err.message });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ display: "flex", height: "100vh", fontFamily: "system-ui, sans-serif" }}>
//           <Sidebar />
    
//           <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//             <Navbar />
      
//       <div className="container my-5">
//         <h2 className="mb-4" style={{ color: theme.primary }}>Organizer Booking Request</h2>

//         {message && (
//           <div className={`alert ${message.type === 'error' ? 'alert-danger' : 'alert-success'}`} role="alert">
//             {message.text}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="p-4 rounded shadow-sm" style={{ backgroundColor: theme.lightGray }}>
//           {/* Event Info */}
//           <fieldset className="mb-4 border p-3 rounded">
//             <legend className="fw-bold">Event Information</legend>
//             <div className="mb-3">
//               <label className="form-label">Event Name*</label>
//               <input className="form-control" name="eventName" value={form.eventName} onChange={handleChange} required />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Event Type</label>
//               <select className="form-select" name="eventType" value={form.eventType} onChange={handleChange}>
//                 <option value="exhibition">Exhibition/Expo</option>
//                 <option value="trade">Trade Expo</option>
//                 <option value="conference">Conference</option>
//                 <option value="workshop">Workshop</option>
//                 <option value="seminar">Seminar</option>
//                 <option value="product_launch">Product Launch</option>
//                 <option value="career_fair">Career/Job Fair</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Description</label>
//               <textarea className="form-control" rows={3} name="description" value={form.description} onChange={handleChange}></textarea>
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Expected Audience</label>
//               <input className="form-control" name="expectedAudience" value={form.expectedAudience} onChange={handleChange} />
//             </div>
//           </fieldset>

//           {/* Date & Time */}
//           <fieldset className="mb-4 border p-3 rounded">
//             <legend className="fw-bold">Date & Time</legend>
//             <div className="row g-3">
//               <div className="col-md-6">
//                 <label className="form-label">Preferred Date*</label>
//                 <input type="date" className="form-control" name="preferredDate" value={form.preferredDate} onChange={handleChange} required />
//               </div>
//               <div className="col-md-6">
//                 <label className="form-label">Alternate Date</label>
//                 <input type="date" className="form-control" name="alternateDate" value={form.alternateDate} onChange={handleChange} />
//               </div>
//             </div>
//             <div className="row g-3 mt-2">
//               <div className="col-md-6">
//                 <label className="form-label">Start Time</label>
//                 <input type="time" className="form-control" name="startTime" value={form.startTime} onChange={handleChange} />
//               </div>
//               <div className="col-md-6">
//                 <label className="form-label">End Time</label>
//                 <input type="time" className="form-control" name="endTime" value={form.endTime} onChange={handleChange} />
//               </div>
//             </div>
//           </fieldset>

//           {/* Venue & Booth */}
//           <fieldset className="mb-4 border p-3 rounded">
//             <legend className="fw-bold">Venue & Booth</legend>
//             <div className="mb-3">
//               <label className="form-label">Venue Type</label>
//               <select className="form-select" name="venueType" value={form.venueType} onChange={handleChange}>
//                 <option value="indoor">Indoor</option>
//                 <option value="outdoor">Outdoor</option>
//                 <option value="hall">Hall</option>
//                 <option value="convention_center">Convention Center</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Venue Address</label>
//               <input className="form-control" name="venueAddress" value={form.venueAddress} onChange={handleChange} />
//             </div>
//             <div className="form-check mb-2">
//               <input className="form-check-input" type="checkbox" name="venueRequired" checked={form.venueRequired} onChange={handleChange} />
//               <label className="form-check-label">Organizer should provide venue</label>
//             </div>
//             <div className="row g-3">
//               <div className="col-md-3">
//                 <label className="form-label">Booth Count</label>
//                 <input type="number" className="form-control" min={0} name="boothCount" value={form.boothCount} onChange={handleChange} />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Booth Size</label>
//                 <select className="form-select" name="boothSize" value={form.boothSize} onChange={handleChange}>
//                   <option value="3x3">3x3</option>
//                   <option value="3x6">3x6</option>
//                   <option value="6x6">6x6</option>
//                 </select>
//               </div>
//               <div className="col-md-3 d-flex align-items-center mt-4">
//                 <div className="form-check">
//                   <input className="form-check-input" type="checkbox" name="electricityRequired" checked={form.electricityRequired} onChange={handleChange} />
//                   <label className="form-check-label">Electricity</label>
//                 </div>
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Tables</label>
//                 <input type="number" className="form-control" min={0} name="tables" value={form.tables} onChange={handleChange} />
//                 <label className="form-label mt-2">Chairs</label>
//                 <input type="number" className="form-control" min={0} name="chairs" value={form.chairs} onChange={handleChange} />
//               </div>
//             </div>
//           </fieldset>

//           {/* Budget & Marketing */}
//           <fieldset className="mb-4 border p-3 rounded">
//             <legend className="fw-bold">Budget & Marketing</legend>
//             <div className="row g-3">
//               <div className="col-md-4">
//                 <label className="form-label">Budget Range</label>
//                 <select className="form-select" name="budgetRange" value={form.budgetRange} onChange={handleChange}>
//                   <option value="low">Low</option>
//                   <option value="standard">Standard</option>
//                   <option value="premium">Premium</option>
//                 </select>
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Payment Preference</label>
//                 <select className="form-select" name="paymentPreference" value={form.paymentPreference} onChange={handleChange}>
//                   <option value="online">Online</option>
//                   <option value="on_site">On-site</option>
//                 </select>
//               </div>
//               <div className="col-md-4 d-flex flex-column justify-content-center mt-2">
//                 <div className="form-check">
//                   <input className="form-check-input" type="checkbox" name="logoPlacement" checked={form.logoPlacement} onChange={handleChange} />
//                   <label className="form-check-label">Logo Placement</label>
//                 </div>
//                 <div className="form-check">
//                   <input className="form-check-input" type="checkbox" name="digitalPromotion" checked={form.digitalPromotion} onChange={handleChange} />
//                   <label className="form-check-label">Digital Promotion</label>
//                 </div>
//               </div>
//             </div>
//           </fieldset>

//           {/* Organizer Contact */}
//           <fieldset className="mb-4 border p-3 rounded">
//             <legend className="fw-bold">Organizer Contact</legend>
//             <div className="mb-3">
//               <label className="form-label">Full Name*</label>
//               <input className="form-control" name="organizerName" value={form.organizerName} onChange={handleChange} required />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Organization</label>
//               <input className="form-control" name="organization" value={form.organization} onChange={handleChange} />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Email*</label>
//               <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Phone</label>
//               <input className="form-control" name="phone" value={form.phone} onChange={handleChange} />
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Additional Requests</label>
//               <textarea className="form-control" rows={3} name="additionalRequests" value={form.additionalRequests} onChange={handleChange}></textarea>
//             </div>
//           </fieldset>

//           <button type="submit" className="btn" style={{ backgroundColor: theme.primary, color: theme.white }} disabled={loading}>
//             {loading ? 'Submitting...' : 'Submit'}
//           </button>
//         </form>
//       </div>
//       </div>
//       </div>
      
//   );
// }
