import React, { useEffect, useState } from "react";
import { FiEdit } from "react-icons/fi";
import { AiOutlineDelete } from "react-icons/ai";
import { IoMdAdd } from "react-icons/io";
import { CiFileOn } from "react-icons/ci";

import "./Note.css";

const NoteBook = () => {


  const [open, setOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [Notes, setNotes] = useState(() => {
    let savedNotes = localStorage.getItem('notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [title, setTitle] = useState("");
  const [Body, setBody] = useState("");
  const [tooglebtn, setToggleBtn] = useState(false);
  const [curentIndex, setCurrentIndex] = useState(() => {
    return Notes.length ? Notes.length - 1 : null
  });
  const [ShowMsg, setShowMsg] = useState(false);



  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(Notes))
  }, [Notes])


  const handleClose = () => {
    setOpen(false);

  };

  const formatDate = () => {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };


  const handleForm = (e) => {
    e.preventDefault();
    if (title.trim() !== "" || Body.trim() !== "") {
      if (curentIndex !== undefined) {
        // Edit case
        const updatedNotes = [...Notes];
        updatedNotes[curentIndex] = {
          ...updatedNotes[curentIndex],
          title,
          Body,
          date: formatDate(),
        };
        setNotes(updatedNotes);
      } else {
        // Add new note
        const newNotes = [...Notes, { title, Body, date: formatDate() }];
        setNotes(newNotes);
        setCurrentIndex(newNotes.length - 1);

        setTitle("");
        setBody("");
      }
      setOpen(false);
    } else {
      alert("please add data");
    }
    console.log(Notes)
  };


  const handleNoteBtn = (index) => {
    setCurrentIndex(index);
    setSidebarOpen(!sidebarOpen);
    tooglebtn ? setToggleBtn(false) : setToggleBtn(true)
  }

  const handleToggleHamburger = () => {
    setSidebarOpen(!sidebarOpen);
    tooglebtn ? setToggleBtn(false) : setToggleBtn(true);

  }

  const handleCrossBtn = () => {
    setSidebarOpen(!sidebarOpen);
    tooglebtn ? setToggleBtn(false) : setToggleBtn(true)


  }

  const handleEdit = () => {
    if (curentIndex !== undefined) {
      setTitle(Notes[curentIndex].title);
      setBody(Notes[curentIndex].Body);
      setOpen(true); // modal open 


    }

  };


  const handleDelete = () => {
    if (curentIndex !== undefined) {
      const updatedNotes = Notes.filter((_, i) => i !== curentIndex);
      setNotes(updatedNotes);

      if (updatedNotes.length > 0) {
        setCurrentIndex(updatedNotes.length - 1); // last note select
      } else {
        setCurrentIndex(undefined);
      }
    }
    
  };

  const handleHover = () => {
    setTimeout(() => {
      ShowMsg == false ? setShowMsg(true) : null;
    }, 200);

    setTimeout(() => {
      setShowMsg(false)
    }, 2000);
  }

  const handleOut = () => {
    ShowMsg == true ? setShowMsg(false) : null;
  }

  
  const handleoverlay=()=>{
    setSidebarOpen(false)
     setToggleBtn(false);
     
  }




  return (
    <div className="notebook-container">
      {/* Sidebar */}
      <aside
        className={`sidebar ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}
      >
        <button onClick={handleCrossBtn} className={`${tooglebtn ? "cross-btn" : 'cross-btn-hide'}`} >❌</button>
        <div className="sidebar-content">
          {Notes.map((item, index) => (
            <button onClick={() => handleNoteBtn(index)} key={index} className="note-button">
              <CiFileOn className="note-icon" />
              <div className="note-texts">
                <label className="note-title">
                  {item.title || "Untitled"}
                </label>
                <label className="note-date">{item.date}</label>
              </div>
            </button>
          ))}
        </div>
        <button onClick={() => {
          setTitle("");
          setBody("");
          setCurrentIndex(undefined);
          setOpen(true);

        }} className="new-file-btn">
          <IoMdAdd /> New File
        </button>
      </aside>


{  tooglebtn && <div onClick={handleoverlay} className="overlay">
  </div>}


      {/* Content Section */}

      <section className="content">
        

        <div style={{ position: "relative" }}>
          {/* Toggle button (mobile) */}
          <button
            onClick={handleToggleHamburger}
            onMouseOver={handleHover}
            onMouseOut={handleOut}
            className={` ${tooglebtn ? 'toggle-btn-hide' : 'toggle-btn'}`}
          >
            ☰
          </button>

          {ShowMsg ? <div className={`hover-msg ${ShowMsg ? "show" : ""}`}> Click For Notes</div> : null}

          <div className="navtitle">
            <h1 >NoteBook</h1>
          </div>
        </div>

        <div className="current-Note-info">
          <h1>✨ Your Last Written Note Appears Below 👇</h1>
        </div>
        <div className="content-box">
          <div className="content-header" >
            <div>
              <h1 className="content-title">
                {Notes[curentIndex]?.title || "No Title"}
              </h1>
              <label className="content-date">
                {Notes[curentIndex]?.date || "29/09/2025"}

              </label>
            </div>
            <div className="content-actions">
              <button onClick={(index) => handleEdit(index)} className="edit-btn">
                <FiEdit />
              </button>
              <button onClick={handleDelete} className="delete-btn">
                <AiOutlineDelete />
              </button>
            </div>
          </div>

          <div className="content-body">
            <p>
              {Notes[curentIndex]?.Body || "No content yet"}
            </p>
          </div>
        </div>

      </section>



      {/* Modal */}
      {open && (
        <div className="modal-overlay">
          <div className="modal">
            <h1 className="modal-title">Notes</h1>

            <form onSubmit={handleForm} className="modal-form">
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter the note title"
              />

              <textarea
                onChange={(e) => setBody(e.target.value)}
                placeholder="Enter the note body"
                value={Body}
              ></textarea>

              <div className="modal-actions">
                <button
                  onClick={handleClose}
                  type="button"
                  className="cancel-btn"
                >
                  Cancel
                </button>


                <button type="submit" className="save-btn">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoteBook;
