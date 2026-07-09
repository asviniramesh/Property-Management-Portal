class Floor < ApplicationRecord
  belongs_to :building
  has_many :units, dependent: :destroy

  validates :building, presence: true
  validates :floor_number, presence: true, numericality: { only_integer: true, greater_than: 0 }
  validates :status, inclusion: { in: %w[available unavailable], allow_blank: true }
end
