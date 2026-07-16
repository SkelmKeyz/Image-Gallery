import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const ImageGallery = ({ images }) => {
    return (
        <Container className="mt-4">
            <Row xs={1} md={2} className="g-4">
                {images.map((img) => (
                    <Col key={img.id} xs={12} md={4} lg={3} className="mb-4">
                        <Card>
                            <Card.Img variant="top" src={img.urls.small} alt={img.alt_description} />
                            <Card.Body>
                                <Card.Title>{img.description || img.alt_description || "Untitled"} </Card.Title>
                                <Card.Text>{img.alt_description || "No description"}
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default ImageGallery;
