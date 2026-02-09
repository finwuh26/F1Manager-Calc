import { Container, Typography, Button } from '@mui/material';
import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 - Page Not Found | F1 Manager Setup Calculator</title>
      </Head>
      <Header />
      <Container maxWidth="xl" component="main" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h1" component="h1" gutterBottom>
          404
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          Page Not Found
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          The page you&apos;re looking for doesn&apos;t exist. Head back to the calculator to optimize your setups.
        </Typography>
        <Link href="/" passHref>
          <Button variant="contained" color="primary">
            Go to Calculator
          </Button>
        </Link>
      </Container>
      <Footer />
    </>
  );
}
