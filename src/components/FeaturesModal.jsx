import { IMPLEMENTED_FEATURES } from '../constants/gameConfig';

function FeaturesModal({ onClose }) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                <h2 className="modal-title">Game Features</h2>

                <ul className="features-list">
                    {IMPLEMENTED_FEATURES.map((feature) => (
                        <li key={feature.id} className="feature-item">
                            <span className="feature-number">{feature.id}</span>
                            <div className="feature-content">
                                <div className="feature-name">{feature.title}</div>
                                <div className="feature-desc">{feature.description}</div>
                            </div>
                        </li>
                    ))}
                </ul>

                <button type="button" className="btn-primary btn-modal-close" onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    );
}

export default FeaturesModal;