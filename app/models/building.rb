class Building < ApplicationRecord
  belongs_to :property
  has_many :floors, dependent: :destroy

  validates :property, presence: true
  validates :name, presence: true
  validates :status, inclusion: { in: %w[active inactive], allow_blank: true }
end
