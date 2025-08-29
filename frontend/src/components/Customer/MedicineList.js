import { useEffect } from "react";
import { Alert, Button, Card, Col, Container, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllMedicines } from "../../actions/MedicineActions";

export function MedicinesList() {
    const medicines = useSelector(state => state.medicineReducer)
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchAllMedicines())
    }, []);

    return (
        <>
            <Container className="mt-5 text-center" >
                <Alert>List of available medicines</Alert>
            </Container>
            <Container>
                <Row>
                    {
                        medicines.map((medicine) => {
                            var date = new Date(medicine.mfgOn);
                                var newDate=date.toLocaleDateString()
                            var date = new Date(medicine.expiryDate);
                                var expDate=date.toLocaleDateString()
                            return (
                                <>
                                    <Col lg={ 4 }>
                                        <Card>
                                            {/* <Card.Img variant="top" src={ this.props.article.urlToImage } /> */ }
                                            <Card.Body>
                                                <Card.Title><h3>{ medicine.name }</h3></Card.Title>
                                                <Card.Text>
                                                    <h1>&#8377;{ medicine.price }</h1>
                                                    <p>mfgOn:-{newDate} </p>
                                                    <p>expiryDate:-{ expDate}</p>
                                                    <Button variant="success" className="btn-sm">Add to cart</Button>
                                                </Card.Text>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </>
                            )
                        })
                    }
                </Row>
            </Container>
        </>
    )
}