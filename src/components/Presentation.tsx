import React from 'react';
interface PresentationProps {
    img: string;
    nom: string;
    age: number;
    description: string;
}


const Presentation : React.FC<PresentationProps> = ({img, nom, age, description}) => {
    return (
        <div className="presentation" style={{ width: "300px", border: "1px solid black", margin: "20px auto", padding: "10px", borderRadius: "8px" }}>
            <img src={img} width="100%" height="250px" alt="" /><br />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                <p style={{ fontSize: "16px" }}>{nom}</p>
                <p style={{ fontSize: "16px" }}>{age} ans</p>
            </div>
            <p style={{ fontSize: "14px", textAlign: "justify" }}>{description}</p>
        </div>
    )
}
export default Presentation;