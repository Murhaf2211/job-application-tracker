import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import api, { errorMessage } from '../api';
import './calendar.css';
import { useI18n } from '../i18n';

const Sidebar = () => {
    const { t } = useI18n();
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        contactPerson: '',
        jobTitle: '',
        phone: '',
        email: '',
        companyWebPage: '',
        status: 'Pending',
        date: '',
        moreInfo: '',
        meetingDate:''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prevData => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        api.post('/api/companies', formData)
            .then(response => {
                console.log("Company added successfully:", response.data);
                setError(null);
                setFormData({
                    name: '',
                    contactPerson: '',
                    jobTitle: '',
                    phone: '',
                    email: '',
                    companyWebPage: '',
                    status: 'Pending',
                    date: '',
                    moreInfo: '',
                    meetingDate:''
                });
            })
            .catch(error => setError(errorMessage(error, t('couldNotAdd'))));
    };

    return (
        <div className="side-br p-4">
            <h4 id="newCompany">{t('newCompany')}</h4><br/><hr/>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Control
                        type="text"
                        placeholder={t('companyName')}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Control
                        type="text"
                        placeholder={t('contactPerson')}
                        name="contactPerson"
                        value={formData.contactPerson}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Control
                        type="text"
                        placeholder={t('jobTitle')}
                        name="jobTitle"
                        value={formData.jobTitle}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Control
                        type="text"
                        placeholder={t('phone')}
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Control
                        type="email"
                        placeholder={t('email')}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Control
                        type="text"
                        placeholder={t('companyWebPage')}
                        name="companyWebPage"
                        value={formData.companyWebPage}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group controlId="statusSelect">
                    <Form.Label className="formlabel">{t('status')}</Form.Label>
                    <Form.Control
                        as="select"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Pending">{t('pending')}</option>
                        <option value="Waiting">{t('waiting')}</option>
                        <option value="Negative">{t('negative')}</option>
                        <option value="Positive">{t('positive')}</option>
                    </Form.Control>
                </Form.Group>
                <br/>

                <Form.Group controlId="date">
                    <Form.Control
                        type="date"
                        name="date"
                        max={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={handleChange}
                    />
                </Form.Group>
                <br/>

                <Form.Group controlId="moreInfo">
                    <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder={t('moreInfoPlaceholder')}
                        name="moreInfo"
                        value={formData.moreInfo}
                        onChange={handleChange}
                    />
                </Form.Group><br/>
                <Form.Group controlId="meetingDate">
                    <Form.Label className="formlabel">{t('meetingDate')}</Form.Label>
                    <Form.Control
                        type="date"
                        name="meetingDate"
                        max={new Date().toISOString().split('T')[0]}
                        value={formData.meetingDate}
                        onChange={handleChange}
                    />
                </Form.Group>
                <br/>
                <hr/>
                {error && <p className="text-danger">{error}</p>}
                <Button variant="primary" type="submit">
                    {t('addCompany')}
                </Button>
            </Form>
        </div>
    );
};

export default Sidebar;