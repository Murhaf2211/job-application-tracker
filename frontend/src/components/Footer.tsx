
import { Container, Navbar } from 'react-bootstrap';
import { useI18n } from '../i18n';

const Footer = () => {
    const { t } = useI18n();
    return (
        <Navbar bg="primary" variant="dark" fixed="bottom" className="mt-4">
            <Container>
                <Navbar.Text className="mx-auto">
                    © {new Date().getFullYear()} JAT App, Murhaf Orfali. {t('rights')}
                </Navbar.Text>
            </Container>
        </Navbar>
    );
};

export default Footer;