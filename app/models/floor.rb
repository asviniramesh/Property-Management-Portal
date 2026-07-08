class Floor < ApplicationRecord
  belongs_to :building
  has_many :units, dependent: :destroy
  validates :floor_number, presence: true
end
