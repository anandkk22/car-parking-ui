import { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';

export const AdminPanel = ({ viewAdminPanel, setViewAdminPanel }) => {
  const [minHrCharges, setMinHrCharges] = useState(0);
  const [fixedCharges, setfixedCharges] = useState(0);
  const [minimumTime, setminimumTime] = useState(0);
  const [minimumAmount, setminimumAmount] = useState(0);
  const isDisabled = minHrCharges === 0 || fixedCharges === 0 || minimumTime === 0 || minimumAmount === 0;

  async function panelUtilities(event) {
    event.preventDefault();
  }
  const handleClose = () => {
    setViewAdminPanel(false);
    setMinHrCharges(0);
    setfixedCharges(0);
    setminimumTime(0);
    setminimumAmount(0)
  }
  return (
    <Modal show={viewAdminPanel} onHide={handleClose} keyboard={false} backdrop="static" centered>
      <Modal.Header closeButton>
        <Modal.Title>Admin Panel</Modal.Title>
      </Modal.Header>
      <form className="flex items-center" onSubmit={panelUtilities}>
        <Modal.Body>
          <div class="form-group">
            <label for="formGroupExampleInput">Per Hour Charges</label>
            <input type="number" className="form-control" id="perHr" aria-describedby="perHr" placeholder="Enter Per Hour Charges" value={minHrCharges}
              onChange={(e) => setMinHrCharges(e.target.value)} />
          </div>

          <div class="form-group mt-4">
            <label for="formGroupExampleInput">Fixed Charges</label>
            <input type="number" className="form-control" id="fixed" aria-describedby="fixedCharges" placeholder="Enter Fixed Charges" value={fixedCharges}
              onChange={(e) => setfixedCharges(e.target.value)} />
          </div>

          <div class="form-group mt-4">
            <label for="formGroupExampleInput">Min Time (In Minutes)</label>
            <input type="number" className="form-control" id="minTIme" aria-describedby="minTime" placeholder="Enter Minimum Time" value={minimumTime}
              onChange={(e) => setminimumTime(e.target.value)} />
          </div>

          <div class="form-group mt-4">
            <label for="formGroupExampleInput">Min Amount</label>
            <input type="number" className="form-control" id="minTIme" aria-describedby="minTime" placeholder="Enter Minimum Time" value={minimumAmount}
              onChange={(e) => setminimumAmount(e.target.value)} />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button type='button' variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type='submit' variant="success" disabled={isDisabled}>
            Submit
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
