import React from "react";
import { Col, Card } from "react-bootstrap";
import { numberWithCommas } from "../utils/utils";

const Menus = ({ menu, masukKeranjang }) => {
  return (
    <Col
      lg={4} 
      md={6} 
      xs={12}
      className="mb-4 d-flex align-items-stretch"
    >
      <Card className="shadow w-100" onClick={() => masukKeranjang(menu)}>
        <Card.Img
          variant="top"
          src={`assets/images/${menu.category.nama.toLowerCase()}/${
            menu.gambar
          }`}
          style={{ objectFit: "cover", height: "180px", cursor: "pointer" }}
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title>
            {menu.nama} <strong>({menu.kode})</strong>
          </Card.Title>
          <Card.Text className="mt-auto">
            Rp. {numberWithCommas(menu.harga)}
          </Card.Text>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default Menus;
