# Smart Campus Microservices using VirtualBox

## Objective
To deploy a smart campus microservice-based application using multiple virtual machines in Oracle VirtualBox and enable communication between services using a private network.

---

## Virtual Machine Setup

| VM Name | Service | IP Address |
|-------|--------|-----------|
| student-vm | Student Service | 10.0.0.3 |
| facility-vm | Facility Service | 10.0.0.2 |

---

## Network Configuration
- Adapter 1: NAT (Internet access)
- Adapter 2: Internal Network
- Static IP addresses assigned manually

---

## Services

### Facility Service
- Port: 3000
- Endpoints:
  - `/AllFacilities`
  - `/facility/{id}`

### Student Service
- Port: 4000
- Endpoint:
  - `/student-info`

---

## How to Run

### Facility Service
```bash
cd facility-service
npm install
node index.js

### Student Service
```bash
cd student-service
npm install
node index.js

## Testing
Test Facility Service (from student-vm)
curl http://10.0.0.2:3000/AllFacilities
curl http://10.0.0.2:3000/facility/{id}

Test Student Service (from student-vm)
curl http://localhost:4000/student-info


