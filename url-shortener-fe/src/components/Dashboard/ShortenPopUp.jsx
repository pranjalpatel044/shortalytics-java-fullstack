import Modal from "@mui/material/Modal";
import CreateNewShorten from "./CreateNewShorten";

const ShortenPopUp = ({ open, setOpen, refetch }) => {
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="shorten-modal-title"
      aria-describedby="shorten-modal-description"
      className="flex justify-center items-center"
    >
      {/* Modal Content */}
      <CreateNewShorten setOpen={setOpen} refetch={refetch} />
    </Modal>
  );
};

export default ShortenPopUp;
