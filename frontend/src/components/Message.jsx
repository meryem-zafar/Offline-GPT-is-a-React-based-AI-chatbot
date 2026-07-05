import React, { useEffect } from 'react'
import moment from 'moment'
import Markdown from 'react-markdown'
import Prism from 'prismjs'
import { assets } from '../assets/assets'

const Message = ({ message }) => {

    useEffect(() => {
        Prism.highlightAll()
    }, [message])

    return (
        <div>
            {message.role === 'user' ? (
                <div className="flex items-start justify-end gap-2 my-4">

                    <div className="flex flex-col gap-2 p-3 px-4 bg-slate-50 dark:bg-[#57317C]/30 border border-[#80609F]/30 rounded-md max-w-2xl text-sm">

                        <div>
                            <Markdown>
                                {message.content}
                            </Markdown>
                        </div>

                        <span className="text-xs text-gray-400">
                            {moment(message.timestamp).format('MMM Do YYYY, h:mm:ss a')}
                        </span>

                    </div>

                    <img
                        src={assets.user_icon}
                        alt="user"
                        className="w-8 h-8 rounded-full"
                    />
                </div>
            ) : (
                <div className="flex justify-start my-4">

                    <div className="inline-flex flex-col gap-2 p-3 px-4 max-w-2xl bg-primary/20 border rounded-md">

                        {message.isImage ? (
                            <img
                                src={message.content}
                                alt="Generated"
                                className="rounded-md max-w-sm"
                            />
                        ) : message.isAudio ? (
                            <audio
                                controls
                                src={message.content}
                                className="max-w-sm"
                            />
                        ) : (
                            <div>
                                <Markdown>
                                    {message.content}
                                </Markdown>
                            </div>
                        )}

                        <span className="text-xs text-gray-400">
                            {moment(message.timestamp).format('MMM Do YYYY, h:mm:ss a')}
                        </span>

                    </div>

                </div>
            )}
        </div>
    )
}

export default Message