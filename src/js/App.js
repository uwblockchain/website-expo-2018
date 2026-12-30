import '../css/App.css';
import React from 'react';
import Navigation from './nav/Navigation';
import Head from './Head';
import BuyTickets from './buyTickets/BuyTickets';
import Video from './video/Video';
import Workshops from './workshops/Workshops';
import Sponsors from './sponsors/Sponsors';
import Schedule from './schedule/Schedule';
import Footer from './footer/Footer';
import Hero from './hero/Hero';
import { Element } from 'react-scroll';
import loadicon from '../img/loadicon.gif';
import Speakers from './speakers/Speakers';
import Advisors from './Advisors';

const LoadingScreen = ({
  loading,
  bgColor,
  textColor,
  logoSrc,
  text,
  children,
}) => (
  <>
    {loading && (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: bgColor,
          color: textColor,
        }}
      >
        {logoSrc && (
          <img src={logoSrc} alt={text} style={{ marginBottom: '1rem' }} />
        )}
        <div>{text}</div>
      </div>
    )}
    {children}
  </>
);

export default class App extends React.Component {
  state = {
    loading: true,
  };

  componentDidMount() {
    this.timer = setTimeout(() => this.setState({ loading: false }), 300);
  }

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  render() {
    return (
      <LoadingScreen
        loading={this.state.loading}
        bgColor="black"
        textColor="white"
        logoSrc={loadicon}
        text="Loading..."
      >
        {/* <img className="app-background" src={BackgroundImage} /> */}
        <div className="App">
          {/* <UnderConstruction></UnderConstruction> */}
          <Head />
          <Navigation />
          <Hero />
          <Video />
          <BuyTickets />
          <Speakers />
          <Element name="schedule">
            <Schedule />
          </Element>
          <Element name="workshops">
            <Workshops />
          </Element>
          <Element name="advisors">
            <Advisors />
          </Element>
          <Element name="sponsors">
            <Sponsors />
          </Element>
          <Footer />
        </div>
      </LoadingScreen>
    );
  }
}
