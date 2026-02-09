import {Container, CircularProgress} from '@mui/material';
import {TabManager} from "../components/Calculator/TabManager";
import dynamic from "next/dynamic";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Head from "next/head";

export function CalculatorPage() {
  return (
    <>
      <Head>
        <title>F1 Manager Setup Calculator - Optimize Your Car Setups</title>
        <meta name="description" content="Find the perfect car setup for every F1 Manager track. Use our advanced calculator to optimize your racing performance." />
      </Head>
      <Header />
      <Container maxWidth="xl" component="main" id="main-content">
        <TabManager />
      </Container>
      <Footer />
    </>
  );
}

const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '50vh',
    width: '100%'
  }}>
    <CircularProgress size={60} />
  </div>
);

export default dynamic(() => Promise.resolve(CalculatorPage), {
  ssr: false,
  loading: LoadingFallback,
});