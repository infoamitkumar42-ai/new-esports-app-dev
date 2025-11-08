
import React from 'react';

const CallToAction = () => {
  return (
    <section className="relative py-16">
      <div className="max-w-site mx-auto">
        <div className="neon-border rounded-2xl p-8 md:p-12 text-center">
          <h3 className="title text-3xl md:text-4xl font-bold">Ready to Climb the Ladder?</h3>
          <p className="subtitle mt-3 max-w-2xl mx-auto">Join thousands of players and hosts building the future of Indian esports.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#join" className="btn-gradient px-6 py-3 rounded-xl font-semibold btn-focus" role="button">Join as Player</a>
            <a href="#host" className="btn-outline px-6 py-3 rounded-xl font-semibold btn-focus" role="button">Host Tournament</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
