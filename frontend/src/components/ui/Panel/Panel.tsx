import styles from './Panel.module.css'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState, useRef, useEffect } from "react";

const Panel = () => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(0);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={styles.main__con}>

      <div className={styles.deskstop}>
        <div className={styles.searchBar}>

          <div className={styles.searchSection}>
            <span className={styles.icon}><img src="/plane.png" alt="" /></span>
            <input className={styles.input} type="text" placeholder="Where are you going?" />
          </div>

          <div className={styles.divider} />

          <div className={styles.searchSection}>
            <span className={styles.icon}><img src="/calendar.png" alt="" /></span>
            <DatePicker
              selectsRange
              startDate={startDate}
              endDate={endDate}
              onChange={(dates) => {
                const [start, end] = dates;
                setStartDate(start);
                setEndDate(end);
              }}
              placeholderText="Check in - Check out"
              className={styles.input}
            />
          </div>

          <div className={styles.divider} />

          <div className={styles.searchSection} style={{ position: 'relative' }}>
            <span className={styles.icon}><img src='/profile2user.png' alt="" /></span>

            <span
              className={styles.infoText}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              style={{ cursor: "pointer", userSelect: "none" }}
            >
              {adults} adult{adults !== 1 ? "s" : ""} • {children} child{children !== 1 ? "ren" : ""} • {rooms} room{rooms !== 1 ? "s" : ""}
            </span>

            <span className={styles.icon}><img src="/tedasuda.png" alt="" /></span>

            {dropdownOpen && (
              <div className={styles.dropdown} ref={dropdownRef}>
                <div className={styles.dropdownRow}>
                  <span className={styles.dropdownLabel}>Adults</span>
                  <div className={styles.counterButtons}>
                    <button
                      className={styles.counterButton}
                      onClick={() => setAdults(adults > 0 ? adults - 1 : 0)}
                    >
                      –
                    </button>
                    <span className={styles.counterValue}>{adults}</span>
                    <button
                      className={styles.counterButton}
                      onClick={() => setAdults(adults + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className={styles.dropdownRow}>
                  <span className={styles.dropdownLabel}>Children</span>
                  <div className={styles.counterButtons}>
                    <button
                      className={styles.counterButton}
                      onClick={() => setChildren(children > 0 ? children - 1 : 0)}
                    >
                      –
                    </button>
                    <span className={styles.counterValue}>{children}</span>
                    <button
                      className={styles.counterButton}
                      onClick={() => setChildren(children + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className={styles.dropdownRow}>
                  <span className={styles.dropdownLabel}>Rooms</span>
                  <div className={styles.counterButtons}>
                    <button
                      className={styles.counterButton}
                      onClick={() => setRooms(rooms > 0 ? rooms - 1 : 0)}
                    >
                      –
                    </button>
                    <span className={styles.counterValue}>{rooms}</span>
                    <button
                      className={styles.counterButton}
                      onClick={() => setRooms(rooms + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className={styles.searchButton}>
            <button> <img className={styles.ale} src="/lupa.png" alt="" /></button>
          </div>
        </div>

      </div>



      <div className={styles.mobile}>
        <div className={styles.searchBar}>

          <div className={styles.searchSection}>
            <span className={styles.icon}><img src="/plane.png" alt="" /></span>
            <input className={styles.input} type="text" placeholder="Where are you going?" />

                  
        
          
          </div>

          <div className={styles.searchButton}>
            <button> <img className={styles.ale} src="/Setings4.png" alt="" /></button>
          </div>
        </div>
      </div>
    </div>

  );
};

export default Panel;
