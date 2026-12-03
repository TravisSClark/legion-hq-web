import React, { useContext, useState } from 'react';
import domtoimage from 'dom-to-image-more';
import { Chip } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Image as ImageIcon } from '@mui/icons-material';
import favicon from 'assets/favicon.svg';
import ListContext from 'context/ListContext';
import DialogModal from './DialogModal';

function ImageExport({ currentList }) {
  const [listSrc, setListSrc] = useState();
  const theme = useTheme();
  const options = {
    cacheBust: true,
    bgcolor: theme.palette.background.default,
    onclone: (clone) => {
      const listHeader = clone.querySelector("#list-header");
      if (listHeader && listHeader.parentElement) {
        listHeader.parentElement.style.backgroundColor = "transparent";
      }
    },
  };
  if (!listSrc) {
    const list = document.getElementById('list-content');
    domtoimage.toPng(list, options).then(src => setListSrc(src));
    return <img alt="loading" className="pulse" src={favicon} />;
  }
  return <img alt="list" src={listSrc} style={{ width: '100%' }} />;
}

function ImageExportButton({ isMobile = false, currentList }) {
  const [isOpen, setIsOpen] = useState(false);
  const {
    setIsBattleforceChoicesOpen,
    setIsCustomClanChoicesOpen,
  } = useContext(ListContext);

  const handleOpen = () => {
    setIsBattleforceChoicesOpen(false);
    setIsCustomClanChoicesOpen(false);
    setIsOpen(true);
  };

  return (
    <div>
      <Chip
        clickable
        disabled={currentList.units.length === 0}
        variant="outlined"
        label="Image"
        icon={<ImageIcon />}
        style={{ marginRight: 4, marginBottom: 4 }}
        onClick={handleOpen}
      />
      <DialogModal
        isOpen={isOpen}
        isMobile={isMobile}
        title="Export Image"
        content={<ImageExport currentList={currentList} />}
        handleClose={() => setIsOpen(false)}
      />
    </div>
  );
};

export default ImageExportButton;
