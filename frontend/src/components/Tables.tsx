import React, { useState, useEffect } from 'react';
import {Table, Modal, Button, Form, InputGroup} from 'react-bootstrap';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import api from '../api';
import './calendar.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useI18n } from '../i18n';

interface Company {
    id?: string;
    name: string;
    contactPerson: string;
    jobTitle: string;
    phone: string;
    email: string;
    companyWebPage: string;
    status: string;
    date: string;
    moreInfo?: string;
    meetingDate?: string;
}

const CompanyTable: React.FC = () => {
    const { t, lang } = useI18n();
    const [companies, setCompanies] = useState<Company[]>([]);
    const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
    const [showModal, setShowModal] = useState(false);


    // Fetch all companies on component mount
    const fetchCompanies = async () => {
        const response = await api.get('/api/companies');
        setCompanies(response.data);
    };

    useEffect(() => {
        fetchCompanies();
    }, []);

    // Handle field change for editing company details
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        if (selectedCompany) {
            const { name, value } = e.target;

            // Clear meetingDate if status is not Positive
            if (name === "status" && value !== "Positive") {
                setSelectedCompany({
                    ...selectedCompany,
                    status: value,
                    meetingDate: ""
                });
            } else {
                setSelectedCompany({
                    ...selectedCompany,
                    [name]: value
                });
            }
        }
    };

    // Handle saving edited company
    const handleSaveCompany = async () => {
        if (selectedCompany) {
            await api.put(`/api/companies/${selectedCompany.id}`, selectedCompany);
            fetchCompanies(); // Refresh the list after updating
            setShowModal(false);
        }
    };

    // Handle delete company
    const handleDeleteCompany = async () => {
        if (selectedCompany && selectedCompany.id) {
            await api.delete(`/api/companies/${selectedCompany.id}`);
            fetchCompanies(); // Refresh the list after deleting
            setShowModal(false);
        }
    };

    // Group companies by their status
    const pendingCompanies = companies.filter(company => company.status === "Pending");
    const waitingCompanies = companies.filter(company => company.status === "Waiting");
    const negativeCompanies = companies.filter(company => company.status === "Negative");
    const positiveCompanies = companies.filter(company => company.status === "Positive");

    const positiveMeetingDates = companies
        .filter(company => company.status === "Positive" && company.meetingDate)
        .map(company => new Date(company.meetingDate!).toDateString());

    const [address, setAddress] = useState<string>('');

    // Function to open Google Maps with the address
    const searchGoogleMaps = () => {
        if (address) {
            const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
            window.open(googleMapsUrl, '_blank');
        } else {
            alert(t('enterAddressAlert'));
        }
    };

    return (
        <div className="container my-4">
            <div className="welcome-card shadow-sm text-center mb-4">
                <div className="d-flex flex-column align-items-center">

                    <div className="welcome-icon mb-2">
                        <i className="fas fa-rocket"></i>
                    </div>

                    <div>
                        <h2 className="welcome-header">{t('welcomeBack')}</h2>
                        <p className="welcome-subtitle">{t('welcomeSubtitle')}</p>
                    </div>
                </div>
            </div>
            <div className="d-flex flex-row justify-content-around ">
                <Calendar
                    locale={lang === 'ar' ? 'ar' : lang === 'de' ? 'de-DE' : 'en-US'}
                    tileClassName={({date}) => {
                     // Check if the date is a positive meeting date
                         return positiveMeetingDates.includes(date.toDateString()) ? 'highlight-meeting' : null;
                    }}
                />
                <Form className="my-4">
                    <Form.Label className="font-weight-bold">{t('findAddress')}</Form.Label>
                    <InputGroup >
                        <Form.Control
                            type="text"
                            placeholder={t('enterAddress')}
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />

                            <Button variant="primary" onClick={searchGoogleMaps}>{t('search')}</Button>

                    </InputGroup>
                </Form>
            </div>
            <br/>
            <hr/>
            <h3>{t('companyList')}</h3>
            <Table responsive bordered hover>
                <thead>
                <tr>
                    <th className="table-header-colour">{t('pendingCompany')}</th>
                    <th className="table-header-colour">{t('waitingCompany')}</th>
                    <th className="table-header-colour">{t('negativeCompany')}</th>
                    <th className="table-header-colour">{t('positiveCompany')}</th>
                </tr>
                </thead>
                <tbody>
                {Array.from({
                    length: Math.max(
                        pendingCompanies.length,
                        waitingCompanies.length,
                        negativeCompanies.length,
                        positiveCompanies.length
                    )
                }).map((_, rowIndex) => (
                    <tr key={rowIndex}>
                        <td className="table-body">
                            {pendingCompanies[rowIndex] ? (
                                <a href="#" onClick={(e) => {
                                    e.preventDefault();
                                    setSelectedCompany(pendingCompanies[rowIndex]);
                                    setShowModal(true);
                                }}>
                                    {pendingCompanies[rowIndex].name}
                                </a>
                            ) : ""}
                        </td>
                        <td className="table-body">
                            {waitingCompanies[rowIndex] ? (
                                <a href="#" onClick={(e) => {
                                    e.preventDefault();
                                    setSelectedCompany(waitingCompanies[rowIndex]);
                                    setShowModal(true);
                                }}>
                                    {waitingCompanies[rowIndex].name}
                                </a>
                            ) : ""}
                        </td>
                        <td className="table-body">
                            {negativeCompanies[rowIndex] ? (
                                <a href="#" onClick={(e) => {
                                    e.preventDefault();
                                    setSelectedCompany(negativeCompanies[rowIndex]);
                                    setShowModal(true);
                                }}>
                                    {negativeCompanies[rowIndex].name}
                                </a>
                            ) : ""}
                        </td>
                        <td className="table-body">
                            {positiveCompanies[rowIndex] ? (
                                <a href="#" onClick={(e) => {
                                    e.preventDefault();
                                    setSelectedCompany(positiveCompanies[rowIndex]);
                                    setShowModal(true);
                                }}>
                                    {positiveCompanies[rowIndex].name}
                                </a>
                            ) : ""}
                        </td>
                    </tr>
                ))}
                </tbody>
            </Table>

            {/* Modal for editing company */}
            {selectedCompany && (
                <Modal className="modal" show={showModal} onHide={() => setShowModal(false)}>
                    <Modal.Header closeButton>
                        <Modal.Title>{t('editCompany')}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form>
                            <Form.Group>
                                <Form.Label className="modalLable">{t('lblCompanyName')}</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    value={selectedCompany.name}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label className="modalLable">{t('lblContactPerson')}</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="contactPerson"
                                    value={selectedCompany.contactPerson}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label className="modalLable">{t('lblJobTitle')}</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="jobTitle"
                                    value={selectedCompany.jobTitle}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label className="modalLable">{t('lblPhone')}</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="phone"
                                    value={selectedCompany.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label className="modalLable">{t('lblEmail')}</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="email"
                                    value={selectedCompany.email}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label className="modalLable">{t('lblWebPage')}</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="companyWebPage"
                                    value={selectedCompany.companyWebPage}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label className="modalLableRed">{t('status')}</Form.Label>
                                <Form.Control
                                    as="select"
                                    name="status"
                                    value={selectedCompany.status}
                                    onChange={handleChange}
                                >
                                    <option value="Pending">{t('pending')}</option>
                                    <option value="Waiting">{t('waiting')}</option>
                                    <option value="Negative">{t('negative')}</option>
                                    <option value="Positive">{t('positive')}</option>
                                </Form.Control>
                            </Form.Group>
                            <Form.Group>
                                <Form.Label className="modalLable">{t('lblDate')}</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="date"
                                    value={selectedCompany.date}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label className="modalLable">{t('lblMoreInfo')}</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    name="moreInfo"
                                    rows={3}
                                    value={selectedCompany.moreInfo || ""}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label className="modalLableRed">{t('meetingDate')}</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="meetingDate"
                                    value={selectedCompany.meetingDate || ""}
                                    onChange={handleChange}
                                    disabled={selectedCompany.status === "Pending"}
                                />
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="danger" onClick={handleDeleteCompany}>
                            {t('delete')}
                        </Button>
                        <Button variant="secondary" onClick={() => setShowModal(false)}>
                            {t('cancel')}
                        </Button>
                        <Button variant="primary" onClick={handleSaveCompany}>
                            {t('save')}
                        </Button>
                    </Modal.Footer>
                </Modal>
            )}
        </div>
    );
};

export default CompanyTable;