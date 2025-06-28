
"use client";

import React, { createContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();



// const SOCKET_URL = "https://socketbackend-hja7.onrender.com/";

const SOCKET_URL = "http://localhost:8001";

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const socketInstance = io(SOCKET_URL, { transports: ['websocket', 'polling'] });

    socketInstance.on('connect', () => {
      setLoading(false); 
    });

    setSocket(socketInstance);

    return () => {
      if (socketInstance) {
        socketInstance.disconnect();
      }
    };
  }, []);

  // if (loading) {
  //   return <div>Connecting...</div>;
  // }

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};

export default SocketContext;
