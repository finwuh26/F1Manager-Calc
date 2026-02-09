import { Container, Typography, Button } from '@mui/material';
import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Custom500() {
  return (
    <>
      <Head>
        <title>500 - Server Error | F1 Manager Setup Calculator</title>
      </Head>
      <Header />
      <Container maxWidth="xl" component="main" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h1" component="h1" gutterBottom>
          500
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          Internal Server Error
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          Something went wrong on our end. Please try again later.
        </Typography>
        <Link href="/" passHref>
          <Button variant="contained" color="primary">
            Go back home
          </Button>
        </Link>
      </Container>
      <Footer />
    </>
  );
}
