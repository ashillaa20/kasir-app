import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import React, { Component } from "react";
import { Row, Col, Button } from "react-bootstrap";
import { numberWithCommas } from "../utils/utils";
import { API_URL } from "../utils/constants";
import ReceiptModal from "./ReceiptModal";

export default class TotalBayar extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showReceiptModal: false,
    };
  }

  handleShowReceipt = () => {
    this.setState({ showReceiptModal: true });
  };

  handleCloseReceipt = () => {
    this.setState({ showReceiptModal: false });
  };

  submitTotalBayar = (totalBayar) => {
    const pesanan = {
      total_bayar: totalBayar,
      menus: this.props.keranjangs,
    };

    axios.post(API_URL + "pesanans", pesanan).then((res) => {
      this.props.history.push("/sukses");
    });
  };

  render() {
    const totalBayar = this.props.keranjangs.reduce(function (result, item) {
      return result + item.total_harga;
    }, 0);

    return (
      <>
        <div className="total-bayar">
          <Row>
            <Col>
              <h4>
                Total Harga :{" "}
                <strong className="float-right">
                  Rp. {numberWithCommas(totalBayar)}
                </strong>
              </h4>
              <Button
                variant="primary"
                block
                className="mb-2 mt-4"
                onClick={this.handleShowReceipt}
                disabled={this.props.keranjangs.length === 0}
              >
                <FontAwesomeIcon icon={faShoppingCart} /> <strong>BAYAR</strong>
              </Button>
            </Col>
          </Row>
        </div>
        <ReceiptModal
          show={this.state.showReceiptModal}
          handleClose={this.handleCloseReceipt}
          keranjangs={this.props.keranjangs}
          totalBayar={totalBayar}
          submitTotalBayar={this.submitTotalBayar}
        />
      </>
    );
  }
}
