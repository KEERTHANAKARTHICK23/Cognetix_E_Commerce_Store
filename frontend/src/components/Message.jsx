const Message = ({ variant, children }) => {
    const getVariantClass = () => {
        switch (variant) {
            case 'danger':
                return 'bg-red-100 text-red-700 border-red-400';
            case 'success':
                return 'bg-green-100 text-green-700 border-green-400';
            case 'warning':
                return 'bg-yellow-100 text-yellow-700 border-yellow-400';
            case 'info':
            default:
                return 'bg-blue-100 text-blue-700 border-blue-400';
        }
    };

    return (
        <div className={`border-l-4 p-4 mb-4 rounded ${getVariantClass()}`} role="alert">
            {children}
        </div>
    );
};

Message.defaultProps = {
    variant: 'info',
};

export default Message;
