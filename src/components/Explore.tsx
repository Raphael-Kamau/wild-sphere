const Explore = () => {
  return (
    <div>
      <h2>Explore Page</h2>
      <p>
        Discover nature, species, and habitats in real time.
        You can explore more rare species on <a href="https://www.boredpanda.com/rarest-animals/">Boredpanda</a>
        You can find a full list of endangered species on <a href="https://en.wikipedia.org/wiki/Lists_of_extinct_species">Wikipedia's extinct species index</a> or explore deeper profiles on <a href="https://outforia.com/extinct-animals/">Outforia's extinction breakdown</a> 
      </p>
      <section className="grid">
        <div className="giraffe grid-item">
          <h4>Giraffe</h4>
          <p>
            One of the big five
          </p>
        </div>
        <div className="grid-item">
          <h4>Lion</h4>
          <p>King of the jungle</p>
        </div>
        <div className="grid-item">
          <h4>Elephant</h4>
          <p>BIgest of all</p>
        </div>
        <div className="grid-item">
          <h4>Rhino</h4>
          <p>Tough guy here</p>
        </div>
        <div className="grid-item">
          <h4>Leopard</h4>
          <p>Good in hunting</p>
        </div>
        <div className="grid-item">
          <h4>Gazelle</h4>
          <p>Nice catch but hard to kill</p>
        </div>
      </section>
      <hr />
    </div>
  );
};

export default Explore;
