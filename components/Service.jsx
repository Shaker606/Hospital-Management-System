
import React from "react";

function Service() {
  const services = [
    {
      title: "Cardiology",
      description: "Complete heart care and consultation.",
      image: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=800"
    },
    {
      title: "Emergency Care",
      description: "Emergency medical services available 24/7.",
      image: "https://images.unsplash.com/photo-1516841273335-e39b37888115?w=800"
    },
    {
      title: "Dental Care",
      description: "Professional dental care and treatment.",
      image: "https://images.pexels.com/photos/4769127/pexels-photo-4769127.jpeg?cs=srgb&dl=pexels-anna-shvets-4769127.jpg&fm=jpg"
    },
    {
      title: "Laboratory",
      description: "Accurate medical tests and diagnosis.",
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800"
    },
    {
      title: "General Medicine",
      description: "Healthcare for everyday medical needs.",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800"
    },
    {
      title: "Pediatrics",
      description: "Specialized healthcare for children.",
      image: "https://th.bing.com/th/id/OIP.OFFNpBtkDESTDDNiwACOlwHaE8?w=300&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      title: "Heart problems",
      description: "Specialized healthcare for Heart Patients.",
      image: "data:image/jpeg;base64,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"
    },
    {
      title: "Gynacologists",
      description: "Specialized healthcare for Womens by Yashoda.",
      image: "https://www.shutterstock.com/image-photo/female-gynecologist-working-pregnant-woman-260nw-1415428964.jpg"
    },

    {
      title: "Skin Care",
      description: "Specialized healthcare for children and Adults .",
      image: "https://t4.ftcdn.net/jpg/20/04/52/85/360_F_2004528532_X53Xaf7LA6fRyxB07PzOw5uStQPon2Gi.jpg"
    },

     {
      title: "Diabetes",
      description: "Specialized healthcare for patients suffering from Diabetes .",
      image: "https://alahlimc.ae/wp-content/uploads/2026/02/fast-clinic-near-me.jpg"
    },

    {
      title: "Eye Specialists",
      description: "Specialized healthcare for Eye Patients By Yashoda Groups .",
      image: "https://aurora2020.com/wp-content/uploads/2022/05/eye-exam-woman-optometrist-eye-doctor.jpg"
    },

     {
      title: "CT Scanning",
      description: "Specialized healthcare CT Scans At Yashoda Hospitals .",
      image: "https://tse1.mm.bing.net/th/id/OIP.e5asJL7qoHOnOg9bnbev4QHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    }


    
    

   


  ];

  return (
    <div className="service-page section">
      <h1>Our Medical Services</h1>
      <p className="page-description">
        We provide a wide range of healthcare services.
      </p>

      <div className="service-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.image} alt={service.title} />
            <div className="service-info">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Service;

