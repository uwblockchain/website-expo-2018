import React from 'react';
import { Container, Row, Image, Col } from 'react-bootstrap';
import Contact from '../contact/Contact';
import { Element } from 'react-scroll';

const sponsorImages = import.meta.glob('../../img/sponsors/*', {
  eager: true,
  import: 'default',
});

const SponsorImg = ({ src, imgClass }) => (
  <Col sm={{ span: 10, offset: 1 }}>
    <Image
      fluid
      className={'sponsors-logo ' + imgClass}
      src={sponsorImages['../../img/sponsors/' + src]}
    />
  </Col>
);

const Sponsors = () => (
  <div className="sponsors container">
    <Container>
      <Row>
        <div>
          <h2 className="sponsors-title">Sponsors</h2>
          <p className="sponsors-text">
            This exposition would not be possible without
            <br />
            help from these great sponsors.
          </p>
        </div>
      </Row>
      <Row className="sponsors-images">
        <Container>
          <Row>
            <Col md={6}>
              <SponsorImg src={'alfa-logo.png'} imgClass="coMotion-logo logo" />
            </Col>
            <Col md={6}>
              <SponsorImg src={'galvanize-logo.png'} imgClass="logo" />
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <SponsorImg
                src={'mousebelt-logo.png'}
                imgClass="coMotion-logo logo"
              />
            </Col>
            <Col md={6}>
              <SponsorImg src={'nem-logo.png'} imgClass="coMotion-logo logo" />
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <SponsorImg
                src={'stably-logo.png'}
                imgClass="coMotion-logo logo"
              />
            </Col>
            <Col md={6}>
              <SponsorImg
                src={'comotion-logo-white.png'}
                imgClass="coMotion-logo logo"
              />
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <SponsorImg src={'damm-logo.png'} imgClass="coMotion-logo logo" />
            </Col>
          </Row>
        </Container>
      </Row>
      <Row>
        <p className="sponsors-text">
          If your company is interested in supporting this
          <br />
          event, contact us at{' '}
          <a href="mailto:info@uwblockchain.org">
            info@uwblockchain.org or fill out the form below.
          </a>
        </p>
      </Row>
      <Row>
        <Element name="contact" style={{ width: '100%' }}>
          <Contact />
        </Element>
      </Row>
    </Container>
  </div>
);

export default Sponsors;
