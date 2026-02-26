// Returns a random DNA base
const returnRandBase = () => {
  const dnaBases = ['A', 'T', 'C', 'G']
  return dnaBases[Math.floor(Math.random() * 4)] 
}

// Returns a random single strand of DNA containing 15 bases
const mockUpStrand = () => {
  const newStrand = []
  for (let i = 0; i < 15; i++) {
    newStrand.push(returnRandBase())
  }
  return newStrand
}

const pAequorFactory = (num, array) => {
    return {
        specimenNum: num,
        dna: array,

        mutate() {
            for (let i = 0; i < this.dna.length; i++) {
                let currentLeter = this.dna[i];
                let newLetter = returnRandBase();

                while(newLetter === currentLeter) {
                    newLetter = returnRandBase();
                }
                this.dna[i] = newLetter;
            }
            return this.dna;
        },

        compareDNA(otherOrganism) {
            let sovpadenia = 0;

            for (let i = 0; i < this.dna.length; i++) {
                if (this.dna[i] === otherOrganism.dna[i]) {
                    sovpadenia++;
                }
            }
            let percentage = (sovpadenia / this.dna.length) * 100;
             console.log(`Specimen #${this.specimenNum} and #${otherOrganism.specimenNum} have ${percentage.toFixed(2)}% 
             DNA in common`);
        },

        willLikelySurvive() {
            let amountLett = 0;

            for (let i = 0; i < this.dna.length; i++) {
                if (this.dna[i] === 'C' || this.dna[i] === 'G') {
                    amountLett++;
                }
            }

            let percentage = (amountLett / this.dna.length) * 100;

            // console.log(percentage);

            if (percentage >= 60) {
                return true;
            } else {
                return false;
            }
        }
    }
}

const allOrganisms = [];
for (let i = 1; i <= 30; i++) {
  allOrganisms.push(pAequorFactory(i, mockUpStrand()));
}

const aliveOrganisms = [];
for (let org of allOrganisms) {
    if (org.willLikelySurvive()) {
        aliveOrganisms.push(org);
    }
}

console.log(aliveOrganisms);

// const organism = pAequorFactory(1, mockUpStrand());
// const organism2 = pAequorFactory(2, mockUpStrand());
// organism.compareDNA(organism);
// organism.compareDNA(organism2);
//console.log(organism.willLikelySurvive(organism2));
