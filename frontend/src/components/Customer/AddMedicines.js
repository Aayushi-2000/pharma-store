import { useState } from "react";
import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap";






export function AddMedicines() {
    const [formData, setFormData] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value
        })
    }
    const handleSubmit = (e) => {
        e.preventDefault()
    }
    return (
        <>
            <Container className="mt-3 text-center">
                <Alert>Add a new Product</Alert>
            </Container>
            <Container>
                <Form  onSubmit={handleSubmit}>
                    <Row>
                        <Col lg={ 6 }>
                            <Form.Group className="mb-3" >
                                <Form.Label>name</Form.Label>
                                <Form.Control type="text" name="name" placeholder="Enter product name"onChange={handleChange} />
                            </Form.Group>

                        </Col>
                        <Col lg={ 6 }>
                            <Form.Group className="mb-3" >
                                <Form.Label>Quantity</Form.Label>
                                <Form.Control type="text" name="qty" placeholder="Enter product Quantity" onChange={handleChange}/>
                            </Form.Group>

                        </Col>
                        <Col lg={ 6 }>
                            <Form.Group className="mb-3" >
                                <Form.Label>Price</Form.Label>
                                <Form.Control type="text" name="price" placeholder="Enter product price" onChange={handleChange}/>
                            </Form.Group>

                        </Col>
                        <Col lg={ 6 }>
                            <Form.Group className="mb-3" >
                                <Form.Label>Manufacturing Date</Form.Label>
                                <Form.Control type="date" name="mfgOn" placeholder="Enter product mfgDate" onChange={handleChange}/>
                            </Form.Group>

                        </Col>
                        <Col lg={ 6 }>
                            <Form.Group className="mb-3" >
                                <Form.Label>Expiry Date</Form.Label>
                                <Form.Control type="date" name="expiryDate" placeholder="Enter product expiryDate" onChange={handleChange}/>
                            </Form.Group>

                        </Col>
                        <Col lg={ 6 }>
                            <Form.Group className="mb-3" >
                                <Form.Label>Image</Form.Label>
                                <Form.Control type="file" name="image" placeholder="Enter product image" onChange={handleChange}/>
                            </Form.Group>

                        </Col>
                    </Row>
                    <Button type="submit" value="Add Meedicine " className="btn btn-success">AddMedicines</Button>
                </Form>
            </Container>
        </>
    )
}